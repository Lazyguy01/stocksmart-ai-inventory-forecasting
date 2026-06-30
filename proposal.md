# StockSmart — Detailed Project Proposal

**Team Members:** [Member 1 Name], [Member 2 Name], [Member 3 Name], [Member 4 Name], [Member 5 Name]
**Course:** Foundation of AI — 2026 Semester 1
**Date:** June 2026

---

## 1. Problem Definition and Justification

### The Real-World Need
Think about a local grocery shop in Melbourne. You walk in. What do you see? Often, there is bruised fruit sitting in a basket. Or an empty shelf where eggs should be. Why does this happen? Usually, they just ordered wrong. Maybe they bought extra bananas on Monday. They thought it would be sunny. Then it rained. Nobody came in. The bananas went bad. Or maybe a long weekend was coming up. They did not order enough eggs. They sold out fast. This happens every week. It happens all over Australia.

The main issue is guesswork. Shop owners just guess how much to buy. Big supermarkets like Coles have whole teams for this. They use data. Small shops just look at last week's sales. It is not a fair fight. And guessing causes two big problems. First, they waste food when they order too much. Second, they lose money when they run out of things.

Food waste is a massive problem. The Australian Bureau of Statistics has some crazy numbers on this. They say we waste 7.6 million tonnes of food each year. Retail shops cause a lot of that. Small grocers do not make much profit. Their margins are maybe 2% to 5%. So, when they throw out old food, they throw away actual cash. It hurts their business.

### Target Users and Purpose
**Target Users:** Independent grocery store owners. Also local fruit shops and small bakeries in Australia. Basically anyone still using paper or basic spreadsheets for inventory.

**Product Purpose:** We want to give them a simple dashboard. It will tell them how much food to order for the next week. It uses their past sales. It also looks at local weather and events. It is very easy to use.

### Justifying the Use of AI
Why use AI? Why not just a better spreadsheet? Because shopping habits are complicated. A person can't easily calculate all the changes in their head. Three main things drive sales:
1. **Past sales.** Weekends are busier than Tuesdays.
2. **Weather.** If it is 35 degrees on Saturday, people buy cold drinks. If it rains on Wednesday, the shop stays empty.
3. **Events.** Footy finals change what people buy. So do school holidays.

A normal app can't mix all these things easily. An AI model can. Machine learning is great at finding these patterns. It gives a solid prediction. We do not want to replace the shop owner. We just want to give them a better starting point than a wild guess.

---

## 2. Market and Value Analysis

### Identifying the Market Demand
Australia has over 15,000 small grocery and convenience stores. IBISWorld and AACS report this. The real number is higher if you add butchers and bakeries. Almost all of them struggle with stock. There is a huge market for a smart tool here. But it must be simple. A busy owner needs to check it on their phone in five minutes.

### Competitor Comparison
There are many inventory tools. But they fail for this audience:
- **Shopify POS / Square:** Good for payments. Good for tracking what sold. But they don't predict future sales based on weather.
- **Zoho Inventory / Lightspeed:** Made for big retail. They cost over $90 a month. They are hard to learn. A local shop doesn't need huge enterprise software.
- **Notebooks:** Free. But they rely on memory. They ignore weather changes.

StockSmart fills a specific gap. It only focuses on predicting fresh food orders for small shops.

### Value Creation and Cost Considerations
StockSmart helps in three ways:
- **Less food waste:** Shops order what they actually need. They throw away less. Saving just $50 a week on bad food equals $2,600 a year.
- **Fewer empty shelves:** Keeping popular items in stock means more sales.
- **Saving time:** Owners stop guessing every Sunday night. They just look at the AI list.

**Costs:** We will use a freemium model. The base app is free. It covers up to 30 items. This means zero risk for a small shop. A premium version might cost $15 a month. That gives longer trends and emails suppliers directly. Our AI is small and cheap to run on cloud servers. So this model works.

---

## 3. AI Development Plan

### The Proposed AI System
We are building a time-series forecasting system. It takes daily sales numbers. It adds weather data and holidays. Then it predicts sales for the next 7 days.

### Model Training Strategy
We decided against Deep Learning. No neural networks. Small shops do not have enough data for that. Also, running heavy models costs too much money.

Our plan is this:
1. **Initial Prototype:** We start with a simple weighted moving average. It looks at the last 7 days. Then it changes the number based on weather. For example, heavy rain drops fruit sales by 15%.
2. **Phase 2 (Machine Learning):** After a few months, we get enough data. We switch to a Random Forest model. This model is great for simple tables of data. It trains very fast.
3. **Refinement:** The AI retrains itself every week. It learns the specific habits of each shop.

---

## 4. Data Requirements and Sourcing Strategy

### Data Needs
The AI needs specific data to work:
- **Vendor Sales Data:** The owner logs this daily. It must be fast. Under three minutes a day is the goal.
- **Weather Forecasts:** We pull this from the Bureau of Meteorology (BoM) API. It gives temp and rain data.
- **Events & Holidays:** We get public holidays from data.gov.au. We also add local events like AFL games.

### Sourcing and Quality
We use official government sources for weather and holidays. This guarantees high quality. For the sales data, the shop owner inputs it. This is the biggest data risk. We must make the app UI very simple so they do not make typos. 

---

## 5. Model Evaluation and Refinement Plan

### Performance Metrics
How do we know the AI works? We track technical and business numbers:
- **Mean Absolute Error (MAE):** The difference between our guess and actual sales. We want to be within 3 to 5 units for popular items.
- **Spoilage Reduction:** The money lost on bad stock. We want to drop this by 20% in two months.
- **Stockout Frequency:** How often shelves go empty.

### Testing and Refinement Approach
Before any shop uses it, we backtest. We take 6 months of past data. We train the AI on the first 4 months. We ask it to guess the last 2 months. Then we compare.

Once it is live, the app has a validation screen. Our prototype shows this in the Insights tab. It tells the owner exactly how accurate the AI was last week. If the AI is wrong, it learns from the mistake during its weekly retraining.

---

## 6. Risk Analysis and Mitigation Strategies

We need to look at what could go wrong. 

### Operational Risks
**The Risk:** The BoM weather API goes down. Our AI loses its weather data.
**The Fix:** The app will save the last known forecast. It can also use historical averages for that month as a backup.

**The Risk:** The shop owner gets bored of logging sales. The AI loses fresh data.
**The Fix:** Logging must take under three minutes. We will also add barcode scanning later to make it faster.

### Technical Risks
**The Risk:** Our servers crash. We lose a shop's entire sales history.
**The Fix:** We will do automated daily backups. We will store data in two different cloud locations.

**The Risk:** The system slows down when 500 shops retrain their AI at the same time.
**The Fix:** We will spread the retraining out over the weekend. Not everyone trains at once.

---

## 7. Ethics, Safety, Bias, Privacy, and Security

This part is super important. If the AI makes a mistake, it really hurts a small business.

### Ethical Risks and Bias
**The Risk:** What if we only train the AI on trendy cafes? It will fail for a regional shop. Or a local Asian grocer. Different shops buy different things. The tool could become biased. It would be useless for certain groups.
**The Fix:** We have to test the AI on different shops. Our pilot will include urban, regional, and ethnic grocers. If the AI makes more errors for one group, we step in. We will build specific models just for them.

### Safety Risks (Over-reliance)
**The Risk:** A shop owner might get lazy. They might blindly trust the AI. A computer glitch could tell them to order 500 cartons of milk. They would lose a lot of money.
**The Fix:** We use a human-in-the-loop design. The AI is just a helper. We never claim it is 100% perfect. The owner has to manually approve the final order. The human always stays in control.

### Privacy and Security
Sales data is very private. Competitors could use it to steal customers.
- **Security:** We encrypt all data (AES-256).
- **Isolation:** Vendor A never sees Vendor B's data. We do not mix them for training.
- **Compliance:** We follow the Australian Privacy Act 1988. We never track individual customer data. We only track what items sold.

---

## 8. Long-term Deployment and Scalability Strategy

How do we grow this? We have a three-phase plan.

**Phase 1: Melbourne Pilot (Months 1-6)**
We will test the app with 50 local grocers. We will fix bugs. We want to see a real 20% drop in food waste.

**Phase 2: Victorian Expansion (Months 7-12)**
We scale up to 500 shops across Victoria. We will also let the app send orders directly to wholesale suppliers.

**Phase 3: National Rollout (Year 2)**
We take StockSmart to Sydney, Brisbane, and other big cities. We will build specific AI models for different climates. We will also pitch the tool to government sustainability programs.

---

### References
1. **Australian Bureau of Statistics (2023).** *Waste Account, Australia, Experimental Estimates*. ABS Cat. No. 4602.0. Available at: [https://www.abs.gov.au/statistics/environment/environmental-management/waste-account-australia-experimental-estimates/latest-release](https://www.abs.gov.au/statistics/environment/environmental-management/waste-account-australia-experimental-estimates/latest-release)
2. **Department of Climate Change, Energy, the Environment and Water (DCCEEW) (2023).** *National Food Waste Strategy*. Available at: [https://www.dcceew.gov.au/environment/protection/waste/food-waste/national-food-waste-strategy](https://www.dcceew.gov.au/environment/protection/waste/food-waste/national-food-waste-strategy)
3. **IBISWorld (2025).** *Convenience Stores in Australia — Market Size and Industry Report*. Available at: [https://www.ibisworld.com/au/industry/convenience-stores/409/](https://www.ibisworld.com/au/industry/convenience-stores/409/)
4. **Makridakis, S., Spiliotis, E., & Assimakopoulos, V. (2018).** *The M4 Competition: Results, findings, conclusion and way forward*. International Journal of Forecasting, 34(4), 802–808. Available at: [https://doi.org/10.1016/j.ijforecast.2018.06.001](https://doi.org/10.1016/j.ijforecast.2018.06.001)
5. **Office of the Australian Information Commissioner (OAIC).** *Australian Privacy Principles (APPs)*. Available at: [https://www.oaic.gov.au/privacy/australian-privacy-principles](https://www.oaic.gov.au/privacy/australian-privacy-principles)
6. **Australian Association of Convenience Stores (AACS) (2024).** *State of the Industry Report*. Available at: [https://aacs.org.au/state-of-the-industry-report/](https://aacs.org.au/state-of-the-industry-report/)
7. **Bureau of Meteorology (BoM).** *Weather Data Services — API Documentation*. Available at: [http://www.bom.gov.au/catalogue/data-feeds.shtml](http://www.bom.gov.au/catalogue/data-feeds.shtml)
8. **Food Innovation Australia Limited (FIAL) (2021).** *National Food Waste Strategy Feasibility Study*. Available at: [https://www.fial.com.au/sharing-knowledge/food-waste](https://www.fial.com.au/sharing-knowledge/food-waste)
9. **Breiman, L. (2001).** *Random Forests*. Machine Learning, 45(1), 5-32. Available at: [https://doi.org/10.1023/A:1010933404324](https://doi.org/10.1023/A:1010933404324)
10. **Australian Government (2025).** *data.gov.au - Australian Public Holidays Dataset*. Available at: [https://data.gov.au/dataset/ds-dga-b1bc6077-dadd-4f61-9f8c-002ab2cdff10/details](https://data.gov.au/dataset/ds-dga-b1bc6077-dadd-4f61-9f8c-002ab2cdff10/details)

---
*This document was prepared as part of the FOAI Assignment 3 group project submission.*
