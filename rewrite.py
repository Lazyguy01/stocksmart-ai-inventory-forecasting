import docx

doc = docx.Document('proposal(1).docx')

replacements = {
    15: "Picture wandering into any independent Melbourne grocer on a Tuesday afternoon—what jumps out at you? You'll likely notice bruised, unsellable fruit lingering in a discount basket, or perhaps an entirely empty shelf where a staple like eggs ought to be. Why the constant mismatch? It almost always boils down to flawed ordering routines; an owner might over-order bananas expecting a sunny rush, only to get slammed by unexpected rain, leaving stock to rot. Conversely, they might underestimate the foot traffic preceding a long weekend, resulting in immediate stockouts. This isn't an isolated incident; it’s a weekly operational failure happening nationwide.",
    16: "The core culprit here is reliance on sheer guesswork. While massive conglomerates like Coles utilize dedicated analytics teams, your average local vendor is stuck eyeballing last week's receipts—a completely uneven playing field. This guess-and-check approach triggers two massive operational hurdles: generating excessive food waste from over-ordering, and leaving money on the table when high-demand items run dry.",
    17: "The scale of this waste is genuinely staggering. Looking at the latest Australian Bureau of Statistics data, the nation throws out roughly 7.6 million tonnes of food annually, with the retail sector acting as a major contributor. Considering independent grocers operate on razor-thin profit margins—typically hovering between just 2% and 5%—tossing out expired produce is literally throwing away their livelihood.",
    19: [("Target Users: ", True), ("Independent grocery store owners, local greengrocers, and small-scale bakeries across the country. Essentially, we are building for the businesses still relying on clipboards, whiteboard markers, or basic Excel sheets for inventory tracking.", False)],
    20: [("Product Purpose: ", True), ("Our goal is to deliver an aggressively simplified, cloud-based dashboard that proactively recommends next week's order quantities. By synthesizing historical sales data with localized weather patterns and public events, the system removes the cognitive load of purchasing.", False)],
    22: "Why inject Artificial Intelligence into this? Why wouldn't a slightly upgraded spreadsheet suffice? Because consumer purchasing habits are incredibly dynamic, making it nearly impossible for a single human to accurately track all overlapping variables in their head. Three primary forces dictate local retail sales:",
    23: "1. Historical Trends: Weekends predictably push higher volume than mid-week lulls.",
    24: "2. Meteorological Impacts: A sudden 35-degree Saturday guarantees a spike in cold beverages, while a Wednesday downpour ensures the shop floor remains dead.",
    25: "3. Calendar Events: An AFL Grand Final completely alters the purchasing demographic compared to standard school holidays.",
    27: "A traditional software application struggles to dynamically weigh these overlapping factors, but a machine learning model inherently excels at identifying exactly these types of non-linear patterns. Our intent isn't to replace the vendor's intuition, but rather to arm them with a robust, data-backed baseline rather than leaving them to guess in the dark.",
    31: "Australia currently supports upwards of 15,000 independent convenience stores and local grocers, according to recent IBISWorld and AACS industry reports. That figure balloons even higher when you factor in specialty butchers and bakeries. The overwhelming majority of these operators grapple with inventory forecasting, highlighting a massive, untapped market for a predictive tool—provided the interface is incredibly low-friction. A stressed shop owner needs to be able to digest the AI's recommendations on their smartphone in under five minutes.",
    34: "While the market is flooded with inventory management software, existing platforms fundamentally miss the mark for this specific demographic:",
    35: "- Shopify POS / Square: Excellent for processing transactions and logging historical sales, but entirely incapable of forecasting future demand based on external variables like weather.",
    36: "- Zoho Inventory / Lightspeed: Built for mid-to-large enterprise retail. They carry hefty monthly subscriptions (often $90+) and feature steep learning curves that local vendors simply do not have the time to navigate.",
    37: "- Pen and Paper: Costs nothing, but relies entirely on the owner's memory and completely ignores shifting environmental variables.",
    39: "StockSmart carves out a highly specific niche: it functions exclusively as a predictive ordering engine for small-scale fresh food retailers.",
    42: "The implementation of StockSmart drives value across three core pillars:",
    43: "- Slashing Food Waste: By aligning orders with actual predicted demand, shops drastically cut their spoilage rates. Preventing just $50 of ruined stock per week translates to $2,600 in annual savings.",
    44: "- Minimizing Stockouts: Ensuring high-velocity items remain on the shelf directly translates to captured revenue.",
    45: "- Reclaiming Time: Owners are freed from the stressful Sunday night ritual of manually calculating orders; they can simply review and approve the AI's generated list.",
    47: [("Costs: ", True), ("We intend to utilize a freemium SaaS model. The baseline application will be entirely free for tracking up to 30 core items, completely eliminating the barrier to entry for hesitant small business owners. A premium tier—priced around $15 monthly—would unlock extended historical trend analysis and direct supplier API integrations. Given the lightweight nature of our forecasting model, cloud computing overhead remains negligible, making this pricing structure highly viable.", False)],
    51: "At its core, we are engineering a time-series forecasting engine. The system ingests daily transactional volume, overlays meteorological forecasts and calendar events, and outputs a highly calculated 7-day demand projection.",
    54: "The vendor data logging process must be hyper-efficient—the absolute ceiling is three minutes of data entry per day. If it takes longer, adoption will fail.",
    55: [("Weather Forecasts: ", True), ("We interface directly with the Bureau of Meteorology (BoM) API to ingest localized temperature and precipitation data.", False)],
    56: [("Events & Holidays: ", True), ("Public holiday schedules are pulled from data.gov.au, augmented with high-impact local events (e.g., AFL matches) that demonstrably alter foot traffic.", False)],
    58: "We explicitly rejected Deep Learning methodologies. Neural networks require massive datasets that local shops simply do not generate, and the computational overhead would destroy our low-cost deployment model.",
    59: "Our deployment roadmap is structured as follows:",
    60: [("Initial Prototype: ", True), ("We launch with a robust weighted moving average algorithm that analyzes the preceding 7 days, applying algorithmic multipliers based on the weather forecast (e.g., discounting predicted fruit sales by 15% during heavy rain).", False)],
    61: [("Phase 2 (Machine Learning): ", True), ("Once sufficient historical data is aggregated over the first fiscal quarter, the backend transitions to a Random Forest regressor. This architecture is exceptionally well-suited for tabular data and boasts incredibly fast training times.", False)],
    62: [("Refinement: ", True), ("The model operates on a continuous feedback loop, retraining itself at the end of each week to adapt to the unique micro-trends of individual stores.", False)],
    65: "By leveraging authoritative government APIs for weather and calendar data, we ensure high-fidelity external inputs. However, the primary vulnerability lies in the vendor's manual sales logging. To mitigate this risk, the user interface must be aggressively simplified to prevent typographical data-entry errors.",
    70: "To validate the system's efficacy, we monitor distinct technical and commercial benchmarks:",
    71: [("Mean Absolute Error (MAE): ", True), ("The absolute variance between the algorithmic prediction and actual sales volume. Our target threshold is a variance of 3-5 units for high-velocity goods.", False)],
    72: [("Spoilage Reduction: ", True), ("The financial value of expired inventory. The project objective is a 20% reduction within the first two months of deployment.", False)],
    73: [("Stockout Frequency: ", True), ("The tracked rate at which primary inventory shelves are entirely depleted.", False)],
    75: "Prior to live deployment, the system undergoes rigorous backtesting. We segment six months of historical data, utilizing the first four months for model training, and reserving the final two months for predictive validation and accuracy scoring.",
    76: "Post-deployment, the dashboard features a dedicated validation module (visible in the 'Insights' tab) that provides the vendor with a transparent breakdown of the previous week's predictive accuracy. Crucially, the model incorporates its own predictive failures into its weekly retraining cycle to continuously optimize its weights.",
    80: "We must critically evaluate potential system failures.",
    83: "The Risk: The BoM API experiences an outage, depriving the model of critical weather parameters.\nThe Fix: The system caches the most recent forecast locally, defaulting to historical monthly climate averages as a fail-safe.",
    85: "The Risk: Vendor fatigue sets in, leading to inconsistent sales logging and starving the model of fresh data.\nThe Fix: The data-entry UI is optimized for sub-three-minute completion, with future roadmap plans to integrate direct barcode scanning.",
    88: "The Risk: Catastrophic server failure resulting in the loss of a vendor's historical data.\nThe Fix: Implementation of automated daily database snapshots distributed across geographically distinct cloud availability zones.",
    90: "The Risk: Server latency spikes when hundreds of stores attempt to retrain their individual models simultaneously.\nThe Fix: Retraining jobs are asynchronously queued and distributed across off-peak weekend hours to balance the computational load.",
    95: "This domain requires strict oversight; an algorithmic failure directly impacts the financial stability of a small business.",
    97: "The Risk: If the training data is heavily skewed toward trendy urban cafes, the model will inevitably fail when deployed in a regional grocer or a specialized ethnic market, rendering the tool highly biased and commercially useless for minority demographics.",
    98: "The Fix: The initial pilot program is deliberately engineered to include a diverse cross-section of urban, regional, and specialty retailers. If the accuracy metrics skew negatively for a specific demographic, we intervene by training localized, bespoke models rather than relying on a generalized monolith.",
    100: "The Risk: Vendors may develop automation bias, blindly accepting the AI's recommendations. An anomalous glitch suggesting an order of 500 milk cartons could financially devastate a shop.",
    101: "The Fix: The system is strictly designed around a human-in-the-loop philosophy. The AI functions as an advisory tool, never an autonomous purchasing agent. The human operator retains absolute authority and must manually authorize every order.",
    103: "Retail sales volume is highly sensitive commercial data.",
    104: [("Security: ", True), ("All database payloads and transmissions are secured via AES-256 encryption.", False)],
    105: [("Isolation: ", True), ("Tenant data is strictly isolated; Vendor A's data is never visible to, nor used to train the model for, Vendor B.", False)],
    106: [("Compliance: ", True), ("The platform adheres strictly to the Australian Privacy Act 1988, completely avoiding the collection of PII (Personally Identifiable Information) by focusing exclusively on aggregate item movement.", False)],
    108: 'The algorithm must not operate as an impenetrable black box. The "Insights" module provides explicit, plain-English rationales for its calculations (e.g., "Avocado orders reduced by 15% due to forecasted Tuesday rainfall"). Furthermore, recognizing the diverse demographic of Australian grocers, the interface avoids dense technical jargon, with multi-language support planned for future iterations.',
    112: "Our scaling strategy is divided into three distinct operational phases.",
    113: "Phase 1: Melbourne Pilot (Months 1-6)\nWe deploy the beta application to 50 localized grocers, focusing intensely on bug resolution and achieving the targeted 20% reduction in food waste.",
    114: "Phase 2: Victorian Expansion (Months 7-12)\nThe user base is scaled to 500 stores statewide, alongside the rollout of a feature allowing the dashboard to automatically dispatch approved order lists to wholesale suppliers.",
    115: "Phase 3: National Rollout (Year 2)\nExpansion into the Sydney and Brisbane markets, requiring the development of climate-specific predictive models. Concurrently, we will pitch the platform to government sustainability initiatives as a commercial waste-reduction tool.",
    120: "StockSmart exemplifies pragmatic, responsible AI deployment. It consciously bypasses bloated, computationally expensive deep learning architectures in favor of highly efficient machine learning algorithms to solve a tangible, immediate problem for independent Australian retailers.",
    121: "By providing small grocers with actionable, data-driven demand forecasting, the system directly curtails retail food waste, protects fragile profit margins, and ensures inventory stability. The solution is technically feasible, ethically sound, and presents a compelling commercial value proposition."
}

def replace_paragraph(p, new_text):
    if isinstance(new_text, str):
        p.text = new_text
    elif isinstance(new_text, list):
        p.clear()
        for text, is_bold in new_text:
            run = p.add_run(text)
            run.bold = is_bold

import shutil
shutil.copy('proposal(1).docx', 'proposal_backup.docx')

for i, p in enumerate(doc.paragraphs):
    if i in replacements:
        replace_paragraph(p, replacements[i])

doc.save('proposal(1).docx')
print("Successfully modified proposal(1).docx")
