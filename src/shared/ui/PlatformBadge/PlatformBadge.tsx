import "./PlatformBadge.css";

import googleIcon from "@assets/platforms/Google.svg";
import yandexIcon from "@assets/platforms/Yandex.svg";
import avitoIcon from "@assets/platforms/Avito.svg";
import vkIcon from "@assets/platforms/VK.svg";
import telegramIcon from "@assets/platforms/Telegram.svg";
import tiktokIcon from "@assets/platforms/TikTok.svg";
import huaweiIcon from "@assets/platforms/Huawei.svg";

interface PlatformBadgeProps {
  platformId: string;
}

const platformIconMap: Record<string, string> = {
  google: googleIcon,
  yandex: yandexIcon,
  avito: avitoIcon,
  vk: vkIcon,
  telegram: telegramIcon,
  tiktok: tiktokIcon,
  huawei: huaweiIcon,
};
export const PlatformBadge = ({ platformId }: PlatformBadgeProps) => {
  return (
    <div className="platform-badge">
      <img
        src={platformIconMap[platformId]}
        alt={platformId}
        className="platform-badge__icon"
      />
    </div>
  );
};
