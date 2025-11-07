import { company, products, clients, inquiries } from "./mockData";

export function buildContext(userMessage) {
  const msg = userMessage.toLowerCase();

  let ctx = `Company: ${company.name}\nTagline: ${company.tagline}\nCertifications: ${company.certifications.join(", ")}\nMain ports: ${company.mainPorts.join(", ")}.\n\n`;

  const matchedProducts = products.filter(
    (p) => msg.includes(p.name.toLowerCase()) || msg.includes(p.id.toLowerCase())
  );

  const matchedClients = clients.filter(
    (c) => msg.includes(c.name.toLowerCase()) || msg.includes(c.country.toLowerCase())
  );

  const matchedInquiries = inquiries.filter(
    (i) =>
      msg.includes(i.client.toLowerCase()) ||
      msg.includes(i.product.toLowerCase()) ||
      msg.includes("inquiry") ||
      msg.includes("quote") ||
      msg.includes("shipment")
  );

  const topProducts = matchedProducts.length ? matchedProducts : products.slice(0, 3);
  const topClients = matchedClients.length ? matchedClients : clients.slice(0, 3);
  const topInquiries = matchedInquiries.length
    ? matchedInquiries
    : inquiries.slice(0, 3);

  ctx += "Products snapshot:\n";
  topProducts.forEach((p) => {
    ctx += `- ${p.id} | ${p.name} | ${p.grade} | ${p.origin} | MOQ ${p.moqMt}MT | Incoterms: ${p.incoterms.join(", ")} | Price range USD/MT: ${p.priceRangeUsdMt[0]}-${p.priceRangeUsdMt[1]}\n`;
  });

  ctx += "\nClients snapshot:\n";
  topClients.forEach((c) => {
    ctx += `- ${c.name} (${c.country}) | Segment: ${c.segment} | Main products: ${c.mainProducts.join(", ")} | Avg volume: ${c.avgAnnualVolumeMt}MT | Terms: ${c.paymentTerms}\n`;
  });

  ctx += "\nInquiries snapshot:\n";
  topInquiries.forEach((i) => {
    ctx += `- ${i.id} | ${i.client} | ${i.product} | ${i.volumeMt}MT | ${i.incoterm} | Status: ${i.status} | Notes: ${i.notes}\n`;
  });

  return ctx;
}
