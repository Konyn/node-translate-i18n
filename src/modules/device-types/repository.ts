import { DeviceTypesCreateInput } from "@/generated/prisma/models";
import { prisma } from "@/lib/prisma";

export class DeviceTypesRepository {
  static async crate(data: DeviceTypesCreateInput) {
    return await prisma.deviceTypes.create({ data });
  }
  static async findByDeviceTypeId(id: number) {
    return await prisma.deviceTypes.findFirst({ where: { id } });
  }
  static async findByDeviceTypeCode(code: string) {
    return await prisma.deviceTypes.findFirst({ where: { code } });
  }
  static async findAll() {
    return await prisma.deviceTypes.findMany({
      include:{
        devices: true
      }
    });
  }
}
