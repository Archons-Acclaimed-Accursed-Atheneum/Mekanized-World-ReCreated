ServerEvents.recipes(bugs => {
    bugs.replaceOutput({id:'nuclearcraft:pressurizer/diamond'}, '#c:gems/diamond', 'kubejs:diamond')
    bugs.replaceInput({}, 'create:andesite_alloy_block', 'kubejs:igneous_alloy_block')
    bugs.remove({output: 'create:andesite_alloy'})
    bugs.remove({id: 'nuclearcraft:alloy_smelter/create/andesite_alloy'})

    ;['ingot', 'block', 'nugget', 'dust'].forEach(type => {
    bugs.replaceInput({}, `draconicevolution:awakened_draconium_${type}`, `kubejs:awakened_draconium_${type}`)
    bugs.replaceOutput({}, `draconicevolution:awakened_draconium_${type}`, `kubejs:awakened_draconium_${type}`)
    })

    bugs.replaceInput({}, 'tfmg:copper_spool', 'kubejs:copper_spool')
    bugs.replaceInput({}, 'tfmg:aluminum_spool', 'kubejs:aluminum_spool')

    bugs.replaceInput({}, '#c:plastics', 'tfmg:plastic_sheet')
    bugs.replaceInput({}, 'industrialforegoing:plastic', 'tfmg:plastic_sheet')
    
    bugs.replaceInput({id: 'create:compacting/blaze_cake'}, '#c:eggs', '#minecraft:coals')
})