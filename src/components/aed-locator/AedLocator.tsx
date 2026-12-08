"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { ArrowRight, LocateFixed, Search } from "lucide-react";
import "leaflet/dist/leaflet.css";
import "./locator.css";
import AedMap, { deviceHref, deviceName } from "./AedMap";
import { countries, distanceKm, findLocality, normalize, type Center, type Country, type Device, type DeviceSnapshot, type Language, type Locality } from "./locator-data";
import { locatorCopy, mapCopy } from "./locator-copy";
import { pageCopy, reportingLink } from "./locator-page-copy";

const pageSize = 8;
const radii = [2, 5, 10, 20, 50];

async function getJson<T>(url: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json() as Promise<T>;
}

export default function AedLocator({ country, language }: { country: Country; language: Language }) {
  const [data, setData] = useState<{ devices: DeviceSnapshot; localities: Locality[] }>();
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [query, setQuery] = useState("");
  const [center, setCenter] = useState<Center | null>(null);
  const [radius, setRadius] = useState(5);
  const [allDay, setAllDay] = useState(false);
  const [message, setMessage] = useState("");
  const [locating, setLocating] = useState(false);
  const [selected, setSelected] = useState<Device | null>(null);
  const [viewport, setViewport] = useState<Device[] | null>(null);
  const [visible, setVisible] = useState(pageSize);
  const [view, setView] = useState(0);
  const geoRequest = useRef(0);
  const copy = mapCopy[language];
  const page = locatorCopy(country, language);
  const ui = pageCopy[language];
  const report = reportingLink(country, language);
  const source = countries[country];
  const locale = `${language}-${country.toUpperCase()}`;
  const numbers = useMemo(() => new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }), [locale]);

  useEffect(() => {
    const controller = new AbortController();
    Promise.all([
      getJson<DeviceSnapshot>("/aed-map/devices.json", controller.signal),
      getJson<Locality[]>("/aed-map/localities.json", controller.signal),
    ]).then(([devices, localities]) => {
      if (!controller.signal.aborted) setData({ devices, localities });
    }).catch(() => {
      if (!controller.signal.aborted) setFailed(true);
    });
    return () => controller.abort();
  }, [attempt]);

  useEffect(() => () => { geoRequest.current += 1; }, []);

  const { points, nearby } = useMemo(() => {
    const filtered = (data?.devices.points ?? []).filter((point) => !allDay || point.hours === "24/7");
    if (!center) return { points: filtered, nearby: [] };
    const nearby = filtered.map((point) => ({ point, distance: distanceKm(center.coords, point) }))
      .filter(({ distance }) => distance <= radius)
      .sort((a, b) => a.distance - b.distance);
    return { points: nearby.map(({ point }) => point), nearby };
  }, [data, center, radius, allDay]);

  const suggestions = useMemo(() => {
    const text = normalize(query);
    if (!data || text.length < 2) return [];
    const matches = new Set<string>();
    for (const [city, code] of data.localities) {
      if (normalize(city).startsWith(text) || code.startsWith(text)) matches.add(`${city} · ${code}`);
      if (matches.size === 12) break;
    }
    return [...matches];
  }, [data, query]);

  function changeCenter(next: Center | null) {
    setCenter(next);
    setViewport(null);
    setSelected(null);
    setVisible(pageSize);
    setMessage("");
    setView((previous) => previous + 1);
  }

  function cancelLocation() {
    geoRequest.current += 1;
    setLocating(false);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!data) return;
    cancelLocation();
    const match = findLocality(query, data.localities, country);
    if (!match) {
      setMessage(copy.notFound);
      return;
    }
    changeCenter(match);
  }

  function locate() {
    if (!navigator.geolocation) {
      setMessage(copy.locationError);
      return;
    }
    const request = ++geoRequest.current;
    setLocating(true);
    setMessage(copy.locating);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        if (request !== geoRequest.current) return;
        setLocating(false);
        setQuery("");
        changeCenter({ label: copy.myLocation, coords: [coords.latitude, coords.longitude] });
      },
      () => {
        if (request !== geoRequest.current) return;
        setLocating(false);
        setMessage(copy.locationError);
      },
      { timeout: 10000, maximumAge: 60000 },
    );
  }

  function reset() {
    cancelLocation();
    setQuery("");
    setAllDay(false);
    setRadius(5);
    changeCenter(null);
  }

  const date = data?.devices.date;
  const results = center ? nearby : (viewport ?? []).map((point) => ({ point, distance: undefined }));
  const countLabel = center ? copy.around : viewport ? ui.scope : copy.devices;
  const count = center ? nearby.length : viewport?.length ?? points.length;
  return (
    <section id="carte-dae" className="aed-locator" aria-label={copy.map}>
      <div className="aed-layout">
        <form className="aed-search" role="search" aria-label={copy.form} onSubmit={submit}>
          <label className="aed-search-label" htmlFor="aed-query">{copy.locality}</label>
          <div className="aed-search-row">
            <input type="search" id="aed-query" value={query} onChange={(event) => setQuery(event.target.value)}
              placeholder={page.example} list="aed-localities" autoComplete="off" required />
            <datalist id="aed-localities">{suggestions.map((value) => <option value={value} key={value} />)}</datalist>
            <button type="submit" className="aed-primary" disabled={!data}><Search size={17} aria-hidden />{copy.search}</button>
            <button type="button" className="aed-secondary" disabled={!data || locating} onClick={locate}>
              <LocateFixed size={17} aria-hidden />{copy.locate}
            </button>
          </div>
          <div className="aed-options">
            <label>{copy.radius} <select aria-label={copy.radius} value={radius} onChange={(event) => {
              setRadius(Number(event.target.value));
              setVisible(pageSize);
              setSelected(null);
            }}>
              {radii.map((value) => <option value={value} key={value}>{value} km</option>)}
            </select></label>
            <label><input type="checkbox" checked={allDay} onChange={(event) => {
              setAllDay(event.target.checked);
              setVisible(pageSize);
              setSelected(null);
            }} />{copy.alwaysOpen}</label>
            <button type="button" className="aed-reset" onClick={reset}>{copy.clear}</button>
          </div>
          {message && <p className="aed-status" role="status">{message}</p>}
          <noscript>{copy.noscript}</noscript>
        </form>

        <AedMap country={country} language={language} points={points} center={center} radius={radius} view={view} selected={selected} onViewport={setViewport} />
        <section className="aed-results" aria-labelledby="aed-result-count">
          <h2 id="aed-result-count" aria-live="polite">
            {!data ? (failed ? copy.unavailable : copy.loading)
              : `${countLabel} · ${numbers.format(count)}`}
          </h2>
          {failed && <button type="button" className="aed-secondary" onClick={() => {
            setFailed(false);
            setAttempt(attempt + 1);
          }}>{copy.retry}</button>}
          {data && !center && !viewport && <p>{copy.start}</p>}
          {data && !center && viewport?.length === 0 && <p>{ui.scopeEmpty}</p>}
          {data && center && <p className="aed-origin"><strong>{center.label}</strong><br />{copy.distance}</p>}
          {data && center && !nearby.length && <p>{copy.empty}</p>}
          {results.length > 0 && <ul className="aed-device-list">
            {results.slice(0, visible).map(({ point, distance }) => (
              <li key={point.id}>
                <button type="button" className="aed-device-button" aria-expanded={selected?.id === point.id}
                  onClick={() => setSelected(selected?.id === point.id ? null : point)}>
                  <span className="aed-device-name"><span className="aed-device-badge">{ui.aed}</span>{deviceName(point, language)}</span>
                  {distance !== undefined && <span className="aed-device-distance">{distance < 1 ? `${numbers.format(Math.round(distance * 1000))} m` : `${numbers.format(distance)} km`}</span>}
                </button>
                {point.address && <p>{point.address}</p>}
                {point.location && <p>{point.location}</p>}
                <p className="aed-access"><span>{copy[point.access]}</span>{point.hours === "24/7" && <span className="aed-always-open">24/7</span>}</p>
                {selected?.id === point.id && <div className="aed-device-detail">
                  {point.hours && point.hours !== "24/7" && <p>{copy.hours} · {point.hours}</p>}
                  <a href={deviceHref(point)} target="_blank" rel="noopener">{copy.mapLink}</a>
                </div>}
              </li>
            ))}
          </ul>}
          {visible < results.length && <button type="button" className="aed-secondary" onClick={() => setVisible(visible + pageSize)}>{copy.more}</button>}
        </section>
        <aside className="aed-report">
          <h2>{ui.contribute}</h2>
          <p>{report.text}</p>
          <a className="aed-primary" href={report.href} target="_blank" rel="noopener">{report.label}<ArrowRight size={15} aria-hidden /></a>
        </aside>
      </div>
      <div className="aed-credits">
        <p>{page.sourceNote} {copy.availability}</p>
        <p>
          {copy.source} · <a href={source.sourceUrl}>{source.source}</a> / <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> (<a href="https://opendatacommons.org/licenses/odbl/1-0/">ODbL</a>)
          {" · "}<a href="/aed-map/devices.json" download>{copy.download}</a>
        </p>
        <p>
          {copy.localitySource} · <a href="https://www.geonames.org/">GeoNames</a> (<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>)
          {date && <>{" · "}{copy.updated} <time dateTime={date}>{new Intl.DateTimeFormat(locale, { timeZone: "UTC" }).format(new Date(date))}</time></>}
        </p>
      </div>
    </section>
  );
}
