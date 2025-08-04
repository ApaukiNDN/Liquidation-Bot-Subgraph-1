import { BigInt, Bytes } from "@graphprotocol/graph-ts"
import { LiquidationCall as LiquidationCallEvent } from "../generated/LendingPool/LendingPool"
import { LiquidationCall } from "../generated/schema"

export function handleLiquidationCall(event: LiquidationCallEvent): void {
  // Create a unique ID for the entity using transaction hash + log index
  let id = event.transaction.hash.toHex() + "-" + event.logIndex.toString()

  let liquidation = new LiquidationCall(id)

  liquidation.collateralAsset = event.params.collateralAsset
  liquidation.debtAsset = event.params.debtAsset
  liquidation.user = event.params.user
  liquidation.debtToCover = event.params.debtToCover
  liquidation.liquidatedCollateralAmount = event.params.liquidatedCollateralAmount
  liquidation.liquidator = event.params.liquidator
  liquidation.receiveAToken = event.params.receiveAToken

  liquidation.blockNumber = event.block.number
  liquidation.blockTimestamp = event.block.timestamp
  liquidation.transactionHash = event.transaction.hash


  liquidation.save()
}
