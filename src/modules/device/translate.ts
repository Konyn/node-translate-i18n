import { translate } from "@/locales";
import { TDeviceSchemaWithDeviceTypes } from "./schema";

export const translateDevice = (
  device: TDeviceSchemaWithDeviceTypes,
  lang: string = "",
) => {
  return {
    ...device,
    name: translate(`device.${device.code.toLocaleLowerCase()}`, lang),
    description: translate(
      `description.${device.code.toLocaleLowerCase()}`,
      lang,
    ),
    deviceType: {
      ...device.deviceType,
      name: translate(
        `deviceType.${device.deviceType?.code.toLocaleLowerCase()}`,
        lang,
      ),
    },
  };
};
