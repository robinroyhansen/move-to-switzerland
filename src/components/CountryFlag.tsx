import Image, { type StaticImageData } from 'next/image';
import type { TopCountryCode } from '@/content/insights/top-countries';
// Flag SVGs from the flag-icons package (MIT), bundled with the site rather than loaded from a CDN.
import flagIL from 'flag-icons/flags/4x3/il.svg';
import flagUS from 'flag-icons/flags/4x3/us.svg';
import flagNO from 'flag-icons/flags/4x3/no.svg';
import flagDE from 'flag-icons/flags/4x3/de.svg';
import flagDK from 'flag-icons/flags/4x3/dk.svg';
import flagRO from 'flag-icons/flags/4x3/ro.svg';
import flagNL from 'flag-icons/flags/4x3/nl.svg';
import flagES from 'flag-icons/flags/4x3/es.svg';
import flagGB from 'flag-icons/flags/4x3/gb.svg';
import flagIN from 'flag-icons/flags/4x3/in.svg';
import flagIT from 'flag-icons/flags/4x3/it.svg';
import flagTR from 'flag-icons/flags/4x3/tr.svg';
import flagFR from 'flag-icons/flags/4x3/fr.svg';
import flagBR from 'flag-icons/flags/4x3/br.svg';
import flagSA from 'flag-icons/flags/4x3/sa.svg';
import flagRU from 'flag-icons/flags/4x3/ru.svg';
import flagBE from 'flag-icons/flags/4x3/be.svg';
import flagHK from 'flag-icons/flags/4x3/hk.svg';
import flagCA from 'flag-icons/flags/4x3/ca.svg';
import flagKR from 'flag-icons/flags/4x3/kr.svg';

const flags: Record<TopCountryCode, StaticImageData> = { IL: flagIL, US: flagUS, NO: flagNO, DE: flagDE, DK: flagDK, RO: flagRO, NL: flagNL, ES: flagES, GB: flagGB, IN: flagIN, IT: flagIT, TR: flagTR, FR: flagFR, BR: flagBR, SA: flagSA, RU: flagRU, BE: flagBE, HK: flagHK, CA: flagCA, KR: flagKR };

/** Small 4:3 flag image; emoji flags render as two letters on Windows. */
export function CountryFlag({ code, alt }: { code: TopCountryCode; alt: string }) {
  return <Image src={flags[code]} alt={alt} width={20} height={15} className="inline-block h-[15px] w-5 shrink-0 rounded-[2px] shadow-[0_0_0_1px_rgba(15,23,42,0.12)]" />;
}
