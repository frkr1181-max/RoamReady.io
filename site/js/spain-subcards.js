let pending;
export async function loadSpainResearch(){
 if(!pending)pending=fetch('data/spain-subcards.json?v=20261129-spain-layout').then(response=>{
  if(!response.ok)throw new Error('Spain topic research could not load. Please try again.');return response.json();
 }).catch(error=>{pending=null;throw error;});
 return pending;
}
// Spain's saved subcard map places only published facts returned for this trip.
export function spainSubcards(data,guideId,eligibleFacts){
 const card=data.cards.find(c=>c.id===guideId);
 return (card?.subcards||[]).map(sub=>{
  const facts=sub.fact_ids.flatMap(id=>eligibleFacts.filter(f=>f.id===id).map(f=>({...f,topic_title:sub.title})));
  return {...sub,facts,research:[]};
 });
}
