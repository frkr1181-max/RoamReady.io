let pending;
export async function loadAustraliaResearch(){
 if(!pending)pending=fetch('data/australia-subcards.json?v=20261201-australia-arrival').then(response=>{
  if(!response.ok)throw new Error('Australia topic research could not load. Please try again.');return response.json();
 }).catch(error=>{pending=null;throw error;});
 return pending;
}
// Use only Australia facts already eligible for the trip; excerpts must remain
// a prefix of the published summary before they can narrow what the topic shows.
export function australiaSubcards(data,guideId,eligibleFacts){
 const card=data.cards.find(c=>c.id===guideId);
 return (card?.subcards||[]).map(sub=>{
  const facts=sub.fact_ids.flatMap(id=>eligibleFacts.filter(f=>f.id===id).map(f=>{
   const excerpt=sub.excerpts?.[f.title];
   const focused=excerpt && f.plain_summary?.startsWith(excerpt) ? {...f,plain_summary:excerpt} : {...f};
   if(sub.display_titles?.[f.title])focused.topic_title=sub.display_titles[f.title];
   else focused.topic_title=sub.title;
   return focused;
  }));
  const research=(sub.research||[]).filter(note=>!(note.published_as||[]).some(title=>eligibleFacts.some(f=>f.title===title)));
  return {...sub,facts,research};
 });
}
