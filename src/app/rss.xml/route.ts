import { news } from "@/lib/content";
export async function GET(){
  const items=news.map(p=>`<item><title>${p.title}</title><link>https://dbi.edu.ng/news/${p.slug}</link><description>${p.excerpt}</description></item>`).join("");
  return new Response(`<?xml version="1.0"?><rss version="2.0"><channel><title>DBI AI Development Centre</title><link>https://dbi.edu.ng</link><description>Sample AIDC news feed</description>${items}</channel></rss>`,{headers:{"Content-Type":"application/xml"}});
}
