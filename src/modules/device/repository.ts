import { prisma } from "@/lib/prisma";
import { CreateDeviceInput } from "./schema";
import { IDeviceRequest } from "./types";

export class DeviceRepository {
  static async create(data: CreateDeviceInput) {
    return await prisma.device.create({ data });
  }
  static async findAll(searchTerm?: string) {
    return await prisma.device.findMany({
      orderBy: { id: "asc" },
      include: { deviceType: true },
      where: { name: searchTerm },
    });
  }
  static async findByName(name: string) {
    return await prisma.device.findFirst({ where: { name } });
  }
  static async findById(id: number) {
    return await prisma.device.findFirst({
      where: { id },
      include: { deviceType: true },
    });
  }
  static async findByCodes(codes: string[]) {
    return await prisma.device.findMany({
      where: {
        code: {
          in: codes,
        },
      },
      orderBy: { id: "asc" },
      include: { deviceType: true },
    });
  }
}
