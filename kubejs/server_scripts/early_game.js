ServerEvents.recipes(early => {
const CM = early.recipes.custommachinery.custom_machine
const bowling = ([output, count], items, [fluid, amount], stirs) => early.custom({
  "type": "extradelight:mixing_bowl",
  "fluids": [{ "amount": amount, "fluid": fluid }],
  "ingredients": items.map(item => ({ "item": item })),
  "result": { "count": count, "id": output },
  "stirs": stirs,
  "utensil": { "tag": "c:spoons" }
})

const mortar = ([output, count], items, [fluid, amount], grinds) => early.custom({
  "type": "extradelight:mortar",
  "fluidOut": { "amount": amount, "id": fluid },
  "grinds": grinds,
  "ingredient": items.map(item => 
    item.startsWith('#') 
      ? { "tag": item.slice(1) } 
      : { "item": item }
  ),
  "result": { "count": count, "id": output }
})

const melt = ([output, amount], item, cooktime) => early.custom({
  "type": "extradelight:melting_pot",
  "cooktime": cooktime || 200,
  "ingredient": item.startsWith('#')
    ? { "tag": item.slice(1) }
    : { "item": item },
  "result": { "amount": amount, "id": output }
})

const vat = ([output, count], [fluid, fluidAmount], ingredients, stageIngredients, stages, usedItem) => early.custom({
  "type": "extradelight:vat",
  "fluids": { "amount": fluidAmount, "fluid": fluid },
  "ingredients": ingredients.map(function(i) {
    return i.startsWith('#') ? { "tag": i.slice(1) } : { "item": i }
  }),
  "result": { "count": count || 1, "id": output },
  "stage_ingredients": stageIngredients.map(function(s) {
    return {
      "ingredient": s.item.startsWith('#') ? { "tag": s.item.slice(1) } : { "item": s.item },
      "lid": s.lid || false,
      "time": s.time
    }
  }),
  "stages": stages,
  "usedItem": { "count": usedItem[1] || 1, "id": usedItem[0] }
})

const evaporate = ([output, count], fluid, time, displayBlock, loottable) => early.custom({
  "type": "extradelight:evaporator",
  "display_block": displayBlock,
  "fluid": {
    "amount": 1000,
    "fluid": fluid
  },
  "loottable": loottable,
  "outItem": {
    "count": count,
    "id": output
  },
  "time": time
})



;['andesite', 'diorite', 'granite'].forEach(igneous => {
early.recipes.createdieselgenerators.hammering(`kubejs:${igneous}_dust`, igneous)
early.recipes.createMilling([`2x kubejs:${igneous}_dust`, CreateItem.of(`kubejs:${igneous}_dust`, 0.5)], igneous)
early.recipes.createCrushing(`4x kubejs:${igneous}_dust`, igneous)
})
early.recipes.shapeless('2x kubejs:igneous_alloy_dust', [
'kubejs:andesite_dust',
'kubejs:diorite_dust',
'kubejs:granite_dust'
])

bowling(
  ['kubejs:igneous_alloy_dust', 3],
  ['kubejs:andesite_dust', 'kubejs:diorite_dust', 'kubejs:granite_dust'],
  ['minecraft:lava', 25],
  2
)

early.shaped('createdieselgenerators:hammer', [
' II',
' SI',
'S  '
], {
I: 'kubejs:iron_ingot',
S: '#c:rods/wooden'
}).id('createdieselgenerators:crafting/hammer')

early.shaped('4x kubejs:glass_ampule', [
' P ',
'P P',
'PPP'
], {
P: '#c:glass_panes'
})

early.recipes.createdieselgenerators.hammering('3x create:shaft', 'kubejs:igneous_alloy_plate')
early.replaceInput({}, 'createcasing:andesite_sheet', 'kubejs:igneous_alloy_plate')
early.remove({id: 'create:crafting/kinetics/shaft'})
early.remove({id: 'create:cutting/andesite_alloy'})
early.remove({id: 'createcasing:pressing/andesite_alloy'})

;[
  'iron',
  'steel',
  'copper',
  'bronze',
  'brass',
  'gold',
  'zinc',
  'igneous_alloy',
  'lead',
  'tin'
].forEach(mettal => {

early.shaped(`kubejs:${mettal}_dust`, [
'X',
'H'
], {
X: `kubejs:${mettal}_ingot`,
H: 'createdieselgenerators:hammer'
}).damageIngredient('createdieselgenerators:hammer')



var fluidId = `kubejs:molten_${mettal}`
if (Fluid.exists(fluidId)) {
    early.recipes.create.mixing(Fluid.of(fluidId, 90), `kubejs:${mettal}_dust`).heated()
}
})

bowling(
  ['kubejs:soldering_alloy_dust', 9],
  ['kubejs:tin_dust', 'kubejs:tin_dust', 'kubejs:tin_dust', 'kubejs:tin_dust', 'kubejs:lead_dust', 'kubejs:zinc_dust', 'kubejs:zinc_dust', 'kubejs:zinc_dust', 'kubejs:zinc_dust'],
  ['minecraft:lava', 10],
  2
)
melt(['kubejs:molten_soldering_alloy', 90], 'kubejs:soldering_alloy_dust', 280)

early.replaceInput({output: 'create:andesite_casing'}, 'create:andesite_alloy', 'kubejs:igneous_alloy_plate')
early.replaceInput({id: 'create:crafting/kinetics/metal_girder'}, 'create:andesite_alloy', 'kubejs:iron_ingot')
early.replaceInput({}, 'create:andesite_alloy', 'kubejs:igneous_alloy_ingot')

early.shaped('4x create:belt_connector', [
'PPP',
'PPP'
], {
P: 'tfmg:plastic_sheet'
})

early.shaped('industrialforegoing:machine_frame_pity', [
'LRL',
'RCR',
'LRL'
], {
L: '#minecraft:logs',
R: 'kubejs:igneous_alloy_rod',
C: 'create:andesite_casing'
}).id('industrialforegoing:machine_frame_pity')



early.replaceInput({type: 'minecraft:crafting_shaped'}, 'industrialforegoing:machine_frame_pity', 'industrialforegoing:machine_frame_simple')

early.remove({id: 'tfmg:casting/plastic_sheet'})

early.shaped('industrialforegoing:dissolution_chamber', [
    'PCP',
    'BFB',
    'GDG'
    ], {
P: 'tfmg:plastic_sheet',
C: '#c:chests/wooden',
B: 'mekanism:advanced_control_circuit',
F: 'industrialforegoing:machine_frame_pity',
G: 'kubejs:gold_gear',
D: 'industrialforegoing:diamond_gear'
}).id('industrialforegoing:dissolution_chamber')


early.replaceInput({}, 'create_new_age:copper_wire', 'kubejs:copper_wire_spool')

early.custom({
  "type": "tfmg:casting",
  "ingredients": [
    {
      "type": "neoforge:single",
      "amount": 144,
      "fluid": "tfmg:molten_plastic"
    }
  ],
  "processing_time": 100,
  "results": [
    {
      "id": "industrialforegoing:plastic"
    }
  ]
})

early.shaped('mekanismengineering:circuit_forge', [
'CIC',
'ISI',
'AMA'
], {
C: 'mekanism_extras:absolute_control_circuit',
I: 'mekanism:ingot_refined_obsidian',
S: 'industrialforegoing:machine_frame_advanced',
A: 'mekanism_extras:alloy_radiance',
M: 'mekanism:ultimate_infusing_factory'
}).id('mekanismengineering:circuit_forge')

early.recipes.mekanism.metallurgic_infusing('mekanism:basic_control_circuit', 'create_new_age:blank_circuit', '40x kubejs:osmic-brass').id('mekanism:control_circuit/basic')
early.replaceInput({id: /mekmm:cnc_.*/}, '#mekanism:alloys/basic', '#mekanism:alloys/infused')
Object.entries({
  osmium: '200x mekanism:osmium',
 'osmic-brass': '40x kubejs:osmic-brass',
  brass: '80x kubejs:brass',
  redstone: '40x mekanism:redstone',
  diamond: '40x mekanism:diamond',
  gold: '40x mekanism:gold',
  carbon: '40x mekanism:carbon',
  tin: '40x mekanism:tin',
  refined_obsidian: '40x mekanism:refined_obsidian'

}).forEach(([input, output]) => {
  infusionconvert(early, input, output)
})


CM('custommachinery:infusion_mixer', 5)
.requireChemical('25x mekanism:osmium')
.requireChemical('5x kubejs:brass')
.produceChemical('10x kubejs:osmic-brass')
.singleCore()
.requireEnergyPerTick(200)
.id('mekanized_machinery:osmic-brass_infusion')

early.shaped('industrialforegoing:material_stonework_factory', [
'RCR',
'PFU',
'GSG'
], {
R: 'tfmg:rubber_sheet',
C: '#c:player_workstations/crafting_tables',
P: 'minecraft:diamond_pickaxe',
F: 'industrialforegoing:machine_frame_pity',
U: 'minecraft:furnace',
G: 'kubejs:gold_gear',
S: 'industrialforegoing:pink_slime'
}).id('industrialforegoing:material_stonework_factory')

early.recipes.createFilling(Item.of('industrialforegoing:pink_slime'), ['slime_ball', Fluid.of('industrialforegoing:pink_slime', 400)])

})