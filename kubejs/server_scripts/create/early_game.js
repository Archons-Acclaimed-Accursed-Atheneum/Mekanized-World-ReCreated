ServerEvents.recipes(create => {
const bowling = ([output, count], items, [fluid, amount], stirs) => create.custom({
  "type": "extradelight:mixing_bowl",
  "fluids": [{ "amount": amount, "fluid": fluid }],
  "ingredients": items.map(item => ({ "item": item })),
  "result": { "count": count, "id": output },
  "stirs": stirs,
  "utensil": { "tag": "c:spoons" }
})

const mortar = ([output, count], items, [fluid, amount], grinds) => create.custom({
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

const melt = ([output, amount], item, cooktime) => create.custom({
  "type": "extradelight:melting_pot",
  "cooktime": cooktime || 200,
  "ingredient": item.startsWith('#')
    ? { "tag": item.slice(1) }
    : { "item": item },
  "result": { "amount": amount, "id": output }
})

const vat = ([output, count], [fluid, fluidAmount], ingredients, stageIngredients, stages, usedItem) => create.custom({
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

const evaporate = ([output, count], fluid, time, displayBlock, loottable) => create.custom({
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
create.recipes.createdieselgenerators.hammering(`kubejs:${igneous}_dust`, igneous)
create.recipes.createMilling([`2x kubejs:${igneous}_dust`, CreateItem.of(`kubejs:${igneous}_dust`, 0.5)], igneous)
create.recipes.createCrushing(`4x kubejs:${igneous}_dust`, igneous)
})
create.recipes.shapeless('2x kubejs:igneous_alloy_dust', [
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

create.shaped('createdieselgenerators:hammer', [
' II',
' SI',
'S  '
], {
I: 'kubejs:iron_ingot',
S: '#c:rods/wooden'
}).id('createdieselgenerators:crafting/hammer')

create.shaped('4x kubejs:glass_ampule', [
' P ',
'P P',
'PPP'
], {
P: '#c:glass_panes'
})

create.recipes.createdieselgenerators.hammering('3x create:shaft', 'kubejs:igneous_alloy_plate')
create.remove({id: 'create:crafting/kinetics/shaft'})
create.remove({id: 'create:cutting/andesite_alloy'})
create.replaceInput({}, 'createcasing:andesite_sheet', 'kubejs:igneous_alloy_plate')
create.remove({id: 'createcasing:pressing/andesite_alloy<'})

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

create.shaped(`kubejs:${mettal}_dust`, [
'X',
'H'
], {
X: `kubejs:${mettal}_ingot`,
H: 'createdieselgenerators:hammer'
}).damageIngredient('createdieselgenerators:hammer')



var fluidId = `kubejs:molten_${mettal}`
if (Fluid.exists(fluidId)) {
    create.recipes.create.mixing(Fluid.of(fluidId, 90), `kubejs:${mettal}_dust`).heated()
}
})

bowling(
  ['kubejs:soldering_alloy_dust', 9],
  ['kubejs:tin_dust', 'kubejs:tin_dust', 'kubejs:tin_dust', 'kubejs:tin_dust', 'kubejs:lead_dust', 'kubejs:zinc_dust', 'kubejs:zinc_dust', 'kubejs:zinc_dust', 'kubejs:zinc_dust'],
  ['minecraft:lava', 10],
  2
)
melt(['kubejs:molten_soldering_alloy', 90], 'kubejs:soldering_alloy_dust', 280)

create.replaceInput({output: 'create:andesite_casing'}, 'create:andesite_alloy', 'kubejs:igneous_alloy_plate')
create.replaceInput({id: 'create:crafting/kinetics/metal_girder'}, 'create:andesite_alloy', 'kubejs:iron_ingot')
create.replaceInput({}, 'create:andesite_alloy', 'kubejs:igneous_alloy_ingot')

create.shaped('4x create:belt_connector', [
'PPP',
'PPP'
], {
P: 'industrialforegoing:plastic'
})

create.shaped('industrialforegoing:machine_frame_pity', [
'LRL',
'RCR',
'LRL'
], {
L: '#minecraft:logs',
R: 'kubejs:igneous_alloy_rod',
C: 'create:andesite_casing'
}).id('industrialforegoing:machine_frame_pity')

})