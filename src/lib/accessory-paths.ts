export const accessoryPaths = {
  batterie: { fr: "/fr/batterie-defibrillateur/", de: "/de/defibrillator-batterie/" },
  electrodes: { fr: "/fr/electrodes-defibrillateur/", de: "/de/defibrillator-elektroden/" },
  armoire: { fr: "/fr/armoire-defibrillateur/", de: "/de/defibrillator-wandschrank/" },
} as const

export type AccessoryCategory = keyof typeof accessoryPaths

export const accessoryCategories = ["batterie", "electrodes", "armoire"] as const

export const accessoryLabels = {
  batterie: { fr: "Batteries", de: "Batterien" },
  electrodes: { fr: "Électrodes", de: "Elektroden" },
  armoire: { fr: "Armoires et supports", de: "Wandschränke und Halterungen" },
} as const
