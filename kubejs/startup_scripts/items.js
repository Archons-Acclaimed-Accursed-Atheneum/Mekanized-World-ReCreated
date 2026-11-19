StartupEvents.registry('item', event => {
    event.create('pyrite_chelation_syringe').food(food => food.nutrition(0).saturation(0).alwaysEdible()).tooltip('§8Use this to cure Systemic Toxicity')
    event.create('sodium_hydrosulfide_chelation_syringe').food(food => food.nutrition(0).saturation(0).alwaysEdible()).tooltip('§8Use this to cure Neurotoxicity')
    event.create('unsaponified_cholesterol_ampule')
    event.create('glass_ampule')
    event.create('cholesterol_wax')

})

const tools = [
    { name: 'createdieselgenerators:hammer', damage: 192 }
]

ItemEvents.modification(event => {
    tools.forEach(tool => {
        event.modify(tool.name, item => {
            item.maxDamage = tool.damage
        })
    })
})