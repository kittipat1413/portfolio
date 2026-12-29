/**
 * The request that ModbusRTU::holdingRegisterRead builds in
 * https://github.com/kittipat1413/Esp8266_Modbus
 */

/** CRC-16/MODBUS, sent low byte first. */
export function crc16(bytes: number[]): number {
  let crc = 0xffff
  for (const byte of bytes) {
    crc ^= byte
    for (let i = 0; i < 8; i++) crc = crc & 1 ? (crc >> 1) ^ 0xa001 : crc >> 1
  }
  return crc
}

export function readRequest(meter: number, register: number, count: number): number[] {
  const body = [meter, 0x03, register >> 8, register & 0xff, count >> 8, count & 0xff]
  const crc = crc16(body)
  return [...body, crc & 0xff, crc >> 8]
}

export const hex = (byte: number) => byte.toString(16).toUpperCase().padStart(2, "0")
