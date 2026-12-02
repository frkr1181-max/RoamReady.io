import { guideById } from './guides.js';
import { japanSubcards } from './japan-subcards.js';
import { argentinaSubcards } from './argentina-subcards.js';
import { spainSubcards } from './spain-subcards.js';
import { franceSubcards } from './france-subcards.js';
import { australiaSubcards } from './australia-subcards.js';
import { countrySubcards } from './country-topics.js?v=20261110-original24';

// The caller supplies only facts eligible for the current trip.
export function topicsForGuide(country,guideId,eligibleFacts,countryData){
  eligibleFacts=eligibleFacts.filter(f=>!f.destination_slug||f.destination_slug===country);
  const guide=guideById(guideId);
  if(!guide)return [];
  // A designed topic (or draft note) alone must not create an empty public card.
  if(country==='japan')return japanSubcards(countryData,guideId,eligibleFacts)
    .filter(topic=>topic.facts.length);
  if(country==='argentina')return argentinaSubcards(countryData,guideId,eligibleFacts)
    .filter(topic=>topic.facts.length);
  if(country==='spain'&&countryData?.country==='spain')return spainSubcards(countryData,guideId,eligibleFacts)
    .filter(topic=>topic.facts.length);
  if(country==='france'&&countryData?.country==='france')return franceSubcards(countryData,guideId,eligibleFacts)
    .filter(topic=>topic.facts.length);
  if(country==='australia'&&countryData?.country==='australia')return australiaSubcards(countryData,guideId,eligibleFacts)
    .filter(topic=>topic.facts.length);
  const connected=countrySubcards(countryData,country,guide,eligibleFacts);
  if(connected)return connected;
  return eligibleFacts.filter(fact=>guide.categories.includes(fact.category))
    .map(fact=>({id:fact.id,title:fact.title,facts:[fact],research:[]}));
}
