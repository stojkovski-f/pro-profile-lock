-- CreateTable
CREATE TABLE "Note" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "date" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "body" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Note_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "Note_slug_key" ON "Note"("slug");

INSERT INTO "Note" ("id", "slug", "date", "title", "body", "createdAt", "updatedAt") VALUES
('seed-note-1', 'what-recycling-actually-recovers', '2025-06-18', 'What recycling actually recovers', 'Plastic recycling is often described as a loop. For most polymers it is a narrowing path. A bottle, a film, or a car part is a recipe: a base polymer plus pigments, fillers, stabilizers, and sometimes several layers bonded together. Collection can gather the object. Sorting can guess the main resin. Washing can remove some dirt. What comes out the other end is rarely the same material that went in.

Mechanical recycling melts and reshapes plastic. Heat and shear shorten polymer chains, so the new pellet is usually weaker or less predictable than virgin resin. That is why clear PET bottles often become fiber or sheet, and why film and mixed packaging are hard to bring back as film. Contamination from food, labels, or a different polymer can spoil a whole batch. Designers who want a second life have to choose simpler structures, fewer colors, and resins that sorting plants already recognize.

Chemical recycling breaks polymers back toward monomers or fuels. It can handle some streams that mechanical lines reject, but it needs energy, clean enough feedstock, and a plant that actually runs. A claim of recyclability means little if the local system cannot sort, sell, and reprocess that specific grade. The useful question is not whether a polymer can be recycled in principle. It is which fraction is recovered, at what quality, and into which next product.', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('seed-note-2', 'polymer-choice-in-industrial-products', '2025-11-04', 'Polymer choice in industrial products', 'Industry does not buy “plastic.” It buys a property at a price: stiffness, clarity, a barrier to oxygen, heat resistance, or the ability to survive a production line. Polyethylene film keeps food dry and cheap to ship. Polypropylene hinges flex millions of times. Polycarbonate holds a clear window under impact. Engineering grades in cars and electronics replace metal when weight, corrosion, or a complex shape matters more than the familiarity of steel.

Those choices are commercial before they are environmental. A resin wins when it molds quickly, meets a regulation, and does not fail in a customer’s hands. Additives that make a product last ten years outdoors can also make it harder to recycle. Multilayer packaging that extends shelf life can cut food waste and still be a problem in a sorting plant. The same molecule can be a responsible choice in one product and a poor one in another.

The useful work sits in that gap: keep the performance commercial users already pay for, and change the polymer, the additive, or the product structure so the environmental cost drops without asking the factory to start over. Better commercial use is the condition for a lower impact. A material that cannot be processed, certified, and sold will not replace the one that can.', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('seed-note-3', 'cost-scale-and-lower-impact', '2026-03-12', 'Cost, scale, and lower impact', 'The economics of polymers are scale economics. Virgin resin is the output of huge plants that run continuously. Recycled resin is the output of many smaller, messier streams. When oil and gas are cheap, virgin material can undercut a recycler who has to collect, sort, and still hit a specification. When brand owners or regulators require recycled content, demand can appear before supply is stable, and prices jump.

That tension decides which ideas leave the lab. A polymer that composts only in an industrial facility does not help a city with no such facility. A recycled grade that costs more and fails a drop test will not stay on a product line after the pilot. Lower impact has to survive purchasing, quality control, and the next quarter’s margin. The improvements that last are the ones a converter can run on existing machines, a retailer can explain without a footnote, and a waste system can actually take back.

Reducing environmental impact and improving commercial use are the same design problem seen from two sides. Cut the material that does no work. Keep the performance that customers notice. Make the end of life match a system that exists, or be honest that it does not. The industry moves when the better option is also the one that still makes sense on a purchase order.', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);
