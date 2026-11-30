let pending;
export async function loadArgentinaResearch(){
 if(!pending)pending=fetch('data/argentina-subcards.json').then(response=>{
  if(!response.ok)throw new Error('Argentina topic research could not load. Please try again.');return response.json();
 }).catch(error=>{pending=null;throw error;});
 return pending;
}
// Match only facts already filtered by the live API (or its labeled snapshot).
// The saved mappings describe placement; they never reintroduce unpublished facts.
export function argentinaSubcards(data,guideId,eligibleFacts){
 const card=data.cards.find(c=>c.id===guideId);
 return (card?.subcards||[]).map(sub=>{
  const facts=sub.fact_ids.flatMap(id=>eligibleFacts.filter(f=>f.id===id).map(f=>({...f,topic_title:sub.title})));
  return {...sub,facts,research:[]};
 });
}
