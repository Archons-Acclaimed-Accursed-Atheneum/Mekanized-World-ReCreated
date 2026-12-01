
 // priority: 1000

const MACHINE = function(callback) {
  return new Proxy({}, {
    get: function(target, name) {
      return function(duration) {
        if (duration === undefined) duration = 200

        return callback.recipes.custommachinery.custom_machine(
          `custommachinery:${String(name)}`,
          duration
        )
      }
    }
  })
}


const infusionconvert = function(callback, name, infusion) {
  var forms = ['dust', 'ingot']

  for (var f = 0; f < forms.length; f++) {
    var itemId = `kubejs:${name}_${forms[f]}`

    if (!Item.exists(itemId)) continue

    callback.recipes.custommachinery.custom_machine(
      'custommachinery:infusion_mixer',
      1
    )
      .requireItem(itemId)
      .produceChemical(infusion)
      .singleCore()
      .id(`mekanized_machinery:${name}_${forms[f]}_to_infusion`)
  }
}