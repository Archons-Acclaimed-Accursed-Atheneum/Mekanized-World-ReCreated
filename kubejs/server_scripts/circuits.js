ServerEvents.recipes(circuit => {
    const input = 'create_new_age:blank_circuit'
    circuit.recipes.createSequencedAssembly(
    ['mekanism:basic_control_circuit'],
    input,
    [
    circuit.recipes.createDeploying(input, [input, 'kubejs:osmium_nugget']),
    circuit.recipes.createDeploying(input, [input, 'kubejs:copper_screw']),
    circuit.recipes.createFilling(input, [input, Fluid.of('kubejs:molten_brass', 45)])
    ])
    .transitionalItem('create_new_age:blank_circuit')
    .loops(4)
})