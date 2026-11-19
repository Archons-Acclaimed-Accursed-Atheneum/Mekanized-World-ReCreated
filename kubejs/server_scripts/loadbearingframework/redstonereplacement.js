BlockEvents.rightClicked(event => {
  if (event.item.id != 'kubejs:redstone_dust') return

  var BlockHitResult = Java.loadClass('net.minecraft.world.phys.BlockHitResult')
  var UseOnContext = Java.loadClass('net.minecraft.world.item.context.UseOnContext')
  var Vec3 = Java.loadClass('net.minecraft.world.phys.Vec3')

  var pos = event.block.pos
  var hit = new BlockHitResult(
    new Vec3(pos.x + 0.5, pos.y + 0.5, pos.z + 0.5),
    event.facing,
    pos,
    false
  )
  var ctx = new UseOnContext(event.player, event.hand, hit)

    if (Items.REDSTONE.useOn(ctx).consumesAction()) {
    event.player.runCommandSilent('playsound minecraft:block.stone.place block @s ~ ~ ~ 1 0.8')
    event.cancel()
  }
})