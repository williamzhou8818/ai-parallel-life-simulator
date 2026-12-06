// composables/useLocale.ts
import { translations } from "~/utils/translations";

export const useLocale = () => {
  const locale = useState<string>("locale", () => "jp");

  const t = (key: keyof typeof translations.jp): string => {
    const dict =
      translations[locale.value as keyof typeof translations] ||
      translations.jp;
    return (
      (dict as Record<string, string>)[key] ??
      (translations.jp as Record<string, string>)[key]
    );
  };

  const setLocale = (l: string) => {
    locale.value = l;
  };

  return { locale, t, setLocale };
};
