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


melt(['kubejs:liquid_rendered_fat', 160], 'kubejs:tallow_dust', 140)
vat(['kubejs:unsaponified_cholesterol_ampule', 1], ['kubejs:liquid_rendered_fat', 400], [], [{ item: 'kubejs:sodium_hydroxide_dust', lid: true, time: 24000 }], 1, ['kubejs:glass_ampule', 1])
mortar(['kubejs:tallow_dust', 2], ['#c:foods/raw_meat'], ['kubejs:liquid_rendered_fat', 15], 4)
mortar(['kubejs:tallow_dust', 2], ['#c:foods/cooked_meat'], ['kubejs:liquid_rendered_fat', 40], 4)

create.recipes.create.filling('kubejs:unsaponified_cholesterol_ampule', [Fluid.of('kubejs:liquid_unsaponified_cholesterol', 500), 'kubejs:glass_ampule'])
create.recipes.create.emptying([Fluid.of('kubejs:liquid_unsaponified_cholesterol', 500), 'kubejs:glass_ampule'], 'kubejs:unsaponified_cholesterol_ampule')
evaporate(['kubejs:cholesterol_wax', 2], 'kubejs:liquid_unsaponified_cholesterol', 10000, 'minecraft:air', 'kubejs:cholesterol')
melt(['kubejs:liquid_cholesterol', 100], 'kubejs:cholesterol_wax', 400)
create.recipes.create.mixing([Fluid.of('kubejs:liquid_pregnenolone', 268), Fluid.of('kubejs:liquid_isocaproaldehyde', 132)], [Fluid.of('kubejs:liquid_cholesterol', 360), Fluid.of('water', 40)]).heated()
create.recipes.create.mixing([Fluid.of('kubejs:hydrogen', 666), Fluid.of('kubejs:oxygen', 333), 'kubejs:bncf_ingot'], [Fluid.of('water', 1000), 'kubejs:bncf_ingot'])
create.recipes.create.mixing('8x kubejs:bncf_ingot', ['kubejs:barium_dust', '2x kubejs:pyrochlore_dust', 'kubejs:iron_dust'])
create.recipes.create.mixing('4x kubejs:bncf_ingot', ['kubejs:barium_dust', 'kubejs:niobium_dust', 'kubejs:calcium_dust', 'kubejs:iron_dust', Fluid.of('kubejs:oxygen', 720)])
})