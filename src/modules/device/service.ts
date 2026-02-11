import { findCodesByTranslation, translate } from "@/locales";
import { DeviceRepository } from "./repository";
import { CreateDeviceInput } from "./schema";
import { IDeviceRequest } from "./types";
import { translateDevice } from "./translate";

export class DeviceService {
  static async create(data: CreateDeviceInput) {
    const exist = await DeviceRepository.findByName(data.name);
    if (exist) throw new Error("Nome já cadastrado");

    const newDevice = await DeviceRepository.create(data);

    return newDevice;
  }

  static async list(query: IDeviceRequest) {
    const list = await DeviceRepository.findAll();
    if (!list) throw new Error("Nada encontrado");

    const translatedList = list.map((device) => translateDevice(device));

    return translatedList;
  }

  static async deviceId(id: number) {
    const device = await DeviceRepository.findById(id);
    if (!device) throw new Error("Dispositivo não encontrado");

    return translateDevice(device);
  }

  static async searchByName(searchTerm: string) {
    if (!searchTerm || searchTerm.trim() === "") {
      const allDevices = await DeviceRepository.findAll();
      return allDevices.map((device) => translateDevice(device));
    }

    const matchingCodes = findCodesByTranslation(searchTerm, "device");

    if (matchingCodes.length === 0) {
      return [];
    }
    const devices = await DeviceRepository.findByCodes(matchingCodes);

    return devices.map((device) => translateDevice(device));
  }
}
