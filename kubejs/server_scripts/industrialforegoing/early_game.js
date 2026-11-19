ServerEvents.recipes(forg => {
    forg.replaceInput({type: 'minecraft:crafting_shaped'}, 'industrialforegoing:machine_frame_pity', 'industrialforegoing:machine_frame_simple')

    forg.shaped('industrialforegoing:dissolution_chamber', [
    'PCP',
    'BFB',
    'GDG'
    ], {
    P: 'industrialforegoing:plastic',
    C: '#c:chests/wooden',
    B: 'mekanism:basic_control_circuit',
    F: 'industrialforegoing:machine_frame_pity',
    G: 'kubejs:gold_gear',
    D: 'industrialforegoing:diamond_gear'
    }).id('industrialforegoing:dissolution_chamber')
})