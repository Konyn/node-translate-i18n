import { DeviceTypesRepository } from "./repository";
import { CreateDeviceTypeInput } from "./shema";
import { DeviceTypeRequest } from "./types";

export class DeviceTypesService {
  static async create(data: CreateDeviceTypeInput) {
    const deviceType = await DeviceTypesRepository.findByDeviceTypeCode(
      data.code,
    );

    if (deviceType) throw new Error("Tipo de dispositivo já cadastrado");

    return await DeviceTypesRepository.crate({
      code: data.code,
      name: data.name,
      device: {
        connect: {
          id: data.deviceId,
        },
      },
    });
  }

  static async findByDeviceTypeId(id: number) {
    const deviceType = await DeviceTypesRepository.findByDeviceTypeId(id);

    if (!deviceType) throw new Error("Tipo de dispositivo não encontrado");

    return deviceType;
  }

  static async list(data: DeviceTypeRequest) {
    const deviceType = await DeviceTypesRepository.findAll(data);

    if (!deviceType) throw new Error("Tipo de dispositivo não encontrado");

    return deviceType;
  }
}
