const aniUrl = "https://api.tenrai.org/v1/";

export async function getRandomAniManga(choice) {
  const res = await fetch(`${aniUrl}random/${choice}`);
  if (res?.error || res === undefined) throw new Error(`${res.status}`);
  const json = await res.json();
  console.log(json);
  return json.data;
} // async
