export interface Publication {
  id: string;
  category: "eecs" | "interdisciplinary";
  year: number;
  citation: string;
  badges?: string[];
  doi?: string;
  url?: string;
  featured?: boolean;
}

export const eecsPublications: Publication[] = [
  {
    id: "eecs-1",
    category: "eecs",
    year: 2026,
    badges: ["IEEE Xplore", "Scopus"],
    featured: true,
    doi: "10.1109/IcETRAN71739.2026.11727792",
    citation:
      'Pejanović, V., Dumnić, B., Urekar, M., & Samardžić Cvijanović, S. (2026). A Modular-Hybrid System for Power Management and Autonomous Power Optimization in Smart Agriculture. In 2026 13th International Conference on Electrical, Electronic and Computing Engineering (IcETRAN), Veliko Gradište – Srebrno jezero, Serbia, pp. 1–6. IEEE.',
  },
  {
    id: "eecs-2",
    category: "eecs",
    year: 2026,
    badges: ["IEEE Xplore", "Scopus"],
    featured: true,
    doi: "10.1109/IcETRAN71739.2026.11727770",
    citation:
      'Pejanović, V., Urekar, M., Grubač, M., & Popović, V. M. (2026). Pressure and Soil Moisture Sensors Device Design in Irrigation as Part of the Smart Agriculture. In 2026 13th International Conference on Electrical, Electronic and Computing Engineering (IcETRAN), Veliko Gradište – Srebrno jezero, Serbia, pp. 1–6. IEEE.',
  },
  {
    id: "eecs-3",
    category: "eecs",
    year: 2026,
    badges: ["IEEE Xplore", "Scopus"],
    featured: true,
    doi: "10.1109/ZINC69910.2026.11655662",
    citation:
      'Pejanović, V., & Antić, M. (2026). AgriNode – A Modular IoT Platform for Smart Orchard Monitoring and Irrigation Control. In 2026 IEEE Zooming Innovation in Consumer Technologies International Conference (ZINC), Novi Sad, Serbia, pp. 161–166. IEEE.',
  },
  {
    id: "eecs-4",
    category: "eecs",
    year: 2026,
    badges: ["Springer", "WoS"],
    featured: true,
    citation:
      'Pejanović, V., Spalević, V., Pejanović, R., & Mocanu, S. (2026). Analysis and Prediction of Precipitation in Smart Agriculture by Utilizing Multiple ML Models. In Proceedings of the International Conference on Business Excellence (ICBE 2026), Vol. 20, No. 1, Springer.',
  },
  {
    id: "eecs-5",
    category: "eecs",
    year: 2026,
    badges: ["Springer"],
    featured: true,
    citation:
      'Pejanović, V., Zečević Stanojević, O., & Zečević, L. (2026). Edge-Oriented Bit-Packed Storage for IoT Sensor Streams in Smart Agriculture: A Research and Conceptual Framework. In Proceedings of the International Symposium / Conference IS26, Springer, In press (Accepted).',
  },
  {
    id: "eecs-6",
    category: "eecs",
    year: 2026,
    badges: ["Scopus"],
    featured: true,
    citation:
      'Pejanović, V., Zečević Stanojević, O., Radović, G., Zečević, L., & Stojanović, K. (2026). Climate-Smart Agriculture in Serbia: A Science- and Technology-Based Model for Precision Agriculture, IoT, AI and Smart Resource Management. In Proceedings of the 2nd International Conference on Business, Management, and Economics Engineering (FUTURE-BME 2026), Faculty of Technical Sciences, University of Novi Sad, Novi Sad, Serbia, September 29, 2026, In press. ISSN: 3042-2728 (print), 3042-2868 (online).',
  },
  {
    id: "eecs-7",
    category: "eecs",
    year: 2026,
    citation:
      'Somo [Somov], A. G., Ergunova, O., Minh, L. Q., Pejanović, V., Kansra, P., & Belyakova, N. Y. (2026). Evidence-Weighted Competency Selection and Training for Human–AI Teaming in Robotic Search-and-Rescue Operations. In L. B. Nguyen & T. H. Vo (Eds.), Proceedings of the 2026 International Conference on Advanced Technologies for Search & Rescue and Emergency Response Systems (TSE 2026), Hanoi, Vietnam: Le Quy Don Technical University / Science, Technology and Communications Publishing House, pp. 47–50. ISBN: 978-604-67-3491-8.',
  },
  {
    id: "eecs-8",
    category: "eecs",
    year: 2026,
    citation:
      'Pejanović, V., Zečević Stanojević, O., & Stojanović, K. (2026). Hybrid Edge–Fog–Cloud Architectures for Smart Agriculture: A Review of IoT Data Processing, Intelligent Decision-Making and Resource Efficiency. In B. Dudić & J. Premović (Eds.), Proceedings of the Eighth International Scientific Conference "Challenges of Modern Economy and Society through the Prism of Green Economy and Sustainable Development" (CESGED 2026), Novi Sad, Serbia, pp. 426–438. ISBN: 978-86-82408-89-5.',
  },
  {
    id: "eecs-9",
    category: "eecs",
    year: 2026,
    citation:
      'Kiriek, D. O., Kiriek, K. B., Budniakova, M. V., Nikolaev, D. A., Ergunova, O., & Pejanović, V. (2026). A Psychometric User Model as a Control Layer for LLM-Based Managerial Decision Support: Effects on Sycophancy and Epistemic Calibration. In B. Dudić & J. Premović (Eds.), Proceedings of the Eighth International Scientific Conference "Challenges of Modern Economy and Society through the Prism of Green Economy and Sustainable Development" (CESGED 2026), Novi Sad, Serbia, pp. 43–57. ISBN: 978-86-82408-89-5.',
  },
  {
    id: "eecs-10",
    category: "eecs",
    year: 2026,
    citation:
      'Pejanović, V., Zečević Stanojević, O., et al. (2026). Smart Agriculture as an Integrated Data System: A Review of IoT Sensing, Connectivity, Edge–Cloud Computing and Artificial Intelligence. International Journal Polytechnic, Vol. 1, No. 2, Belgrade: Academy of Applied Studies Polytechnic, In press (Accepted for December 2026 issue, Paper ID: IJP-2026-10). ISSN: 2838-234X.',
  },
  {
    id: "eecs-11",
    category: "eecs",
    year: 2026,
    doi: "10.46793/zbIEP25.761P",
    citation:
      'Pejanović, V., Zarić, G., & Cogoljević, V. (2026). Application of Microcontrollers in Smart Agriculture. In M. Nedeljković, M. Jeločnik, & R. Patarlageanu (Eds.), Proceedings of the International Scientific Conference "Sustainable Agriculture and Rural Development – VI", Institute of Agricultural Economics, pp. 761–770. ISBN: 978-86-6269-150-7. e-ISBN: 978-86-6269-151-4.',
  },
  {
    id: "eecs-12",
    category: "eecs",
    year: 2026,
    citation:
      'Erić, P., Stojanović, K., Zvezdanović, M., Ivanišević, A., & Pejanović, V. (2026). GIS and the Construction of a Digital Representation of the Terrain in a Sustainable Economic Model of Traffic Planning. In B. Dudić & J. Premović (Eds.), Proceedings of the 7th International Scientific Conference "Challenges of Modern Economy and Society through the Prism of Green Economy and Sustainable Development" (CESGED 2026), FIMEK, pp. 369–377. ISBN: 978-86-82408-38-3.',
  },
  {
    id: "eecs-13",
    category: "eecs",
    year: 2025,
    badges: ["IEEE Xplore", "Scopus"],
    featured: true,
    doi: "10.1109/IcETRAN66854.2025.11114313",
    citation:
      'Pejanović, V., & Urekar, M. (2025). Retrofitting Legacy Photo-Sensor Infrastructure for Hybrid Smart Agriculture and Industry 4.0. In 2025 12th International Conference on Electrical, Electronic and Computing Engineering (IcETRAN), Čačak, Serbia, pp. 1–6. IEEE.',
  },
  {
    id: "eecs-14",
    category: "eecs",
    year: 2025,
    badges: ["IEEE Xplore", "Scopus"],
    featured: true,
    doi: "10.1109/IcETRAN66854.2025.11114226",
    citation:
      'Tomić, J., Pejanović, V., Zoltan, Č., & Sovilj, P. (2025). Machine Learning Methods in Measurements of Photovoltaic Power Plants. In 2025 12th International Conference on Electrical, Electronic and Computing Engineering (IcETRAN), Čačak, Serbia, pp. 1–5. IEEE.',
  },
  {
    id: "eecs-15",
    category: "eecs",
    year: 2025,
    citation:
      'Pejanović, V., & Ergunova, O. (2025). Smart Solutions for Climate Challenges – Application of Machine Learning in Agriculture. In B. Dudić & J. Premović (Eds.), Proceedings of the Fifth International Scientific Conference (CESGED 2025), Novi Sad, Serbia: FIMEK, pp. 403–409. ISBN: 978-86-82408-58-1.',
  },
  {
    id: "eecs-16",
    category: "eecs",
    year: 2024,
    badges: ["ERIH PLUS"],
    featured: true,
    doi: "10.35120/sciencej0301139p",
    citation:
      'Pejanović, V., & Radaković, M. (2024). Classification of Cognitive Stress as a Psychological Indicator Through Machine Learning. SCIENCE International Journal, 3(1), 139–143.',
  },
  {
    id: "eecs-17",
    category: "eecs",
    year: 2024,
    citation:
      'Pejanović, V., Petrović, N., Kasapović, S., Tomić, I., & Sovilj, P. (2024). Metrology and Measurement-Information Systems in Smart Agriculture with the Application of Artificial Intelligence. In Proceedings of the Congress of Metrologists 2024, Directorate of Measures and Precious Metals, Serbia. ISBN: 978-86-906004-1-0.',
  },
  {
    id: "eecs-18",
    category: "eecs",
    year: 2024,
    citation:
      'Pejanović, V., Ivanković, M., Kalamković, J., & Sovilj, P. (2024). Application of Metrology and Performance Metrics in Measuring the Prediction of Cognitive Stress Through Machine Learning. In Proceedings of the Congress of Metrologists 2024, Directorate of Measures and Precious Metals, Serbia. ISBN: 978-86-906004-1-0.',
  },
  {
    id: "eecs-19",
    category: "eecs",
    year: 2024,
    citation:
      'Pejanović, V., Stanojević, B., & Sovilj, P. (2024). Implementation of a Machine Learning Method with Metrology Principles in a Simulated Computer Network. In Proceedings of the Congress of Metrologists 2024, Directorate of Measures and Precious Metals, Serbia. ISBN: 978-86-906004-1-0.',
  },
  {
    id: "eecs-20",
    category: "eecs",
    year: 2024,
    citation:
      'Djordjević, F., Petrović, N., Pejanović, V., & Bojanić, M. (2024). Measurement-Information System for Acquisition, Transmission and Processing of Biomedicine Signals. In Proceedings of the XXX Conference on Development Trends (TREND 2024), Vrnjačka Banja, Serbia, February 7–10, 2024, pp. 368–371. ISBN: 978-86-6022-635-0.',
  },
  {
    id: "eecs-21",
    category: "eecs",
    year: 2024,
    citation:
      'Petrović, N., Djordjević, F., Pejanović, V., Borojević, S., & Sovilj, P. (2024). Application of Multispectral Brain Mapping in Assessing Learning Processes. In Proceedings of the XXX Conference on Development Trends (TREND 2024), Vrnjačka Banja, Serbia, February 7–10, 2024, pp. 372–376. ISBN: 978-86-6022-635-0.',
  },
  {
    id: "eecs-22",
    category: "eecs",
    year: 2024,
    citation:
      'Pejanović, V., Petrović, N., Djordjević, F., & Sovilj, P. (2024). Simulation Model of Smart Agriculture Using Agent-Based Model Technology. In Proceedings of the XXX Conference on Development Trends (TREND 2024), Vrnjačka Banja, Serbia, February 7–10, 2024, pp. 377–380. ISBN: 978-86-6022-635-0.',
  },
  {
    id: "eecs-23",
    category: "eecs",
    year: 2024,
    citation:
      'Pejanović, V. (2024). Application of Machine Learning in Network Traffic Optimization. In Proceedings of the 4th International Scientific and Practical Conference "Digitalization and Cybersecurity: Modern Theory and Practice", Omsk, Russian Federation, Oct. 30–31, 2024.',
  },
  {
    id: "eecs-24",
    category: "eecs",
    year: 2024,
    citation:
      'Pejanović, V. (2024). Importance of Computer Networks for Green Economy and Sustainable Development. In B. Dudić & J. Premović (Eds.), Proceedings of the Third International Scientific Conference (CESGED 2024), FIMEK, pp. 362–369. ISBN: 978-86-82408-23-9.',
  },
  {
    id: "eecs-25",
    category: "eecs",
    year: 2024,
    citation:
      'Pejanović, V. (2024). Implementation of Artificial Intelligence in Agriculture, Green Economy and Sustainable Development. In B. Dudić & J. Premović (Eds.), Proceedings of the Fourth International Scientific Conference (CESGED 2024), FIMEK, pp. 268–275. ISBN: 978-86-82408-29-1.',
  },
  {
    id: "eecs-26",
    category: "eecs",
    year: 2023,
    citation:
      'Pejanović, V., Mandić, S., Đerić, J., Evetović, N., Miljuš, S., & Sovilj, P. (2023). Advanced Research Tools in Education Research: Brain–Computer Interface and the Stroop Effect. In Proceedings of the 29th Conference on Development Trends (TREND 2023), Vrnjačka Banja, Serbia, February 8–11, 2023, pp. 351–355. ISBN: 978-86-6022-554-4.',
  },
  {
    id: "eecs-27",
    category: "eecs",
    year: 2023,
    citation:
      'Mandić, S., Pejanović, V., Đerić, J., Evetović, N., Miljuš, S., & Sovilj, P. (2023). Development and Experimental Platform in Teaching Activities in the Field of Brain–Computer Interface. In Proceedings of the 29th Conference on Development Trends (TREND 2023), Vrnjačka Banja, Serbia, February 8–11, 2023, pp. 37–42. ISBN: 978-86-6022-554-4.',
  },
  {
    id: "eecs-28",
    category: "eecs",
    year: 2023,
    citation:
      'Ivanković, M., & Pejanović, V. (2023). Basic Concepts of BCI Systems and Its Application in Treatment of Persons with Autism. In Proceedings of the Conference Measurement-Information Technologies (MIT 2023), Novi Sad, Serbia: Faculty of Technical Sciences, Dec. 26–29, 2023.',
  },
];

export const interdisciplinaryPublications: Publication[] = [
  {
    id: "int-1",
    category: "interdisciplinary",
    year: 2026,
    badges: ["SCI/SCIE", "WoS"],
    featured: true,
    citation:
      'Dudić, B., Pejanović, V., Puška, A., & Marjanović, D. (2026). Evaluation of Agricultural Drones for Organic Production Using an Entropy and CORASO Method-Based Approach. Economics of Agriculture (Ekonomika Poljoprivrede), In press.',
  },
  {
    id: "int-2",
    category: "interdisciplinary",
    year: 2026,
    badges: ["WoS"],
    featured: true,
    doi: "10.17707/AgricultForest.72.1.14",
    citation:
      'Kosev, V., Vasileva, V., Popović, V., Popović, M., Pejanović, V., Radojević, V., & Đurović, I. (2026). Biological Characteristics and Economic Productive Potential of Forage Pea Genotypes. Agriculture and Forestry, 72(1), 231–245.',
  },
  {
    id: "int-3",
    category: "interdisciplinary",
    year: 2026,
    citation:
      'Popović, M. B., Vasileva, V. M., Popović, V. M., Vasilev, E., Pejanović, V., Golijan Pantović, J., Pešić, V., & Krstić, T. (2026). Intercropping of Maize and Millet for Economical Biomass Production. International Journal Polytechnic, 1(1), 1–9. ISSN: 2838-234X.',
  },
  {
    id: "int-4",
    category: "interdisciplinary",
    year: 2026,
    doi: "10.24412/2225-8264-2026-1-1101",
    citation:
      'Pejanović, V. R., Radović, G., Zarić, G., & Popović, V. M. (2026). Climate Change and Agriculture in Regional Economics of BRICS Countries. Herald of Siberian Institute of Business and Information Technologies, 15(1), 105–112.',
  },
  {
    id: "int-5",
    category: "interdisciplinary",
    year: 2026,
    citation:
      'Popović, V. M., Filipović, A., Popović, M. B., Pejanović, V. R., Ilin, S., Popović, D. B., Popović, M. S., & Bošković, J. (2026). Health Benefit and Economic Cereals Production in the Conditions of Climate Change. The Institution of Green Engineers, In press.',
  },
  {
    id: "int-6",
    category: "interdisciplinary",
    year: 2026,
    citation:
      'Bojović, R., Popović, V. M., Gantner, V., Popović, M. S., Popović, M. B., Pejanović, V. R., & Stevanović, A. (2026). Effect of Fertilization and Weather Conditions on the Economical Production of Sugar Beet Root Mass and Health Significance. In Book of Abstracts, 61st Croatian and 21st International Symposium on Agriculture, Dubrovnik, Croatia, In press.',
  },
  {
    id: "int-7",
    category: "interdisciplinary",
    year: 2026,
    url: "https://hdl.handle.net/21.15107/rcub_agrospace_7842",
    citation:
      'Bošković, J., Golijan Pantović, J., Popović, V., Pejanović, V., & Stevanović, A. (2026). Genetic Basis of Polyphenol Biosynthesis and Accumulation in Plant Seeds. In XV International Symposium on Agricultural Sciences (AgroReS 2026), Trebinje, Bosnia and Herzegovina, May 25–28, 2026, p. 185.',
  },
  {
    id: "int-8",
    category: "interdisciplinary",
    year: 2026,
    url: "https://hdl.handle.net/21.15107/rcub_agrospace_7869",
    citation:
      'Popović, V., Golijan Pantović, J., Filipović, V., Pejanović, V., & Stanković, M. (2026). Sustainable Production and Plant Defense Strategies: Genetic and Environmental Perspectives. In ICESS 2026: The 9th International Conference on Economics and Social Sciences, Bucharest, Romania, June 18–19, 2026, Editura ASE, p. 44.',
  },
  {
    id: "int-9",
    category: "interdisciplinary",
    year: 2026,
    citation:
      'Pejanović, V., Rădulescu, C.-V., Dudić, B., & Popović, V. (2026). Data-Driven Economics – Between Precise Algorithms and Imprecise Indicators. In Abstracts of the 9th International Conference on Economics and Social Sciences (icESS 2026), Editura ASE, p. 36. ISBN: 978-606-34-0612-6.',
  },
  {
    id: "int-10",
    category: "interdisciplinary",
    year: 2026,
    doi: "10.46793/GIRR26.007D",
    citation:
      'Dudić, B., Pejanović, V., Stojanović, K., & Zarić, G. (2026). Comparative Analysis of Agricultural Market Trends and Challenges in Slovakia and Serbia. GIRR, 26, 7–14.',
  },
  {
    id: "int-11",
    category: "interdisciplinary",
    year: 2026,
    citation:
      'Pejanović, R., Zečević Stanojević, O., & Pejanović, V. (2026). A New Model of Agricultural Development in the Republic of Serbia under Climate Change Conditions. In B. Dudić & J. Premović (Eds.), Proceedings of the Eighth International Scientific Conference "Challenges of Modern Economy and Society through the Prism of Green Economy and Sustainable Development" (CESGED 2026), Novi Sad, Serbia: FIMEK, pp. 79–85. ISBN: 978-86-82408-89-5.',
  },
  {
    id: "int-12",
    category: "interdisciplinary",
    year: 2026,
    citation:
      'Pejanović, V., Pejanović, R., Zejak, D., & Radović, G. (2026). Energy Crisis as a Cause of Agricultural Crisis. In B. Dudić & J. Premović (Eds.), Proceedings of the 7th International Scientific Conference "Challenges of Modern Economy and Society through the Prism of Green Economy and Sustainable Development" (CESGED 2026), FIMEK, pp. 110–117. ISBN: 978-86-82408-38-3.',
  },
  {
    id: "int-13",
    category: "interdisciplinary",
    year: 2026,
    doi: "10.46793/MAK2026.303P",
    citation:
      'Pejanović, V., Zarić, G., & Pejanović, R. (2026). Smart Agriculture – Technical and Economic Factors of Development. In D. Šikuljak & M. Jovičić (Eds.), Green Transformation of Agribusiness: Innovation as the Key to Sustainable Agriculture, pp. 303–310. ISBN: 978-86-80510-15-6.',
  },
  {
    id: "int-14",
    category: "interdisciplinary",
    year: 2026,
    citation:
      'Dudić, B., Beňová, E., Mittelman, A., Pejanović, V., & Bertić, M. (2026). Agrobiznis kao potencijal za profesionalni i lični razvoj mladih studenata. In B. Dumnić (Ed.), Zbornik radova XXXII Skup Trendovi razvoja (TREND 2026), Faculty of Technical Sciences, University of Novi Sad, pp. 210–212. ISBN: 978-86-6022-770-8.',
  },
  {
    id: "int-15",
    category: "interdisciplinary",
    year: 2026,
    citation:
      'Radović, G., & Pejanović, V. (2026). Tri decenije agrarnog budžeta u Srbiji: očekivanja i realizacija. In M. Arsić, A. Praščević, & I. Vujačić (Eds.), Naučna konferencija "25 godina tranzicije u Srbiji", Faculty of Economics, University of Belgrade, pp. 213–222. ISBN: 978-86-403-1922-5.',
  },
  {
    id: "int-16",
    category: "interdisciplinary",
    year: 2025,
    badges: ["Invited Lecture"],
    featured: true,
    citation:
      'Pejanović, V. (2025, May 30). Smart Agriculture: Approaches to Adaptation [Invited lecture]. In GEA International Scientific Conference "Global Challenges and Local Solutions in Natural Resource Management" (Book of Abstracts), Montenegrin Academy of Sciences and Arts, Podgorica, Montenegro.',
  },
  {
    id: "int-17",
    category: "interdisciplinary",
    year: 2025,
    citation:
      'Pejanović, V. (2025, March 12). From Mathematical Modeling to Visual Simulation: Stochastic Dynamic Programming as Support for Strategic Decision-Making in Business. In Proceedings of the VIII International Scientific and Practical Conference "Eurasian Integration: Modern Trends and Promising Directions", Omsk, Russia.',
  },
  {
    id: "int-18",
    category: "interdisciplinary",
    year: 2025,
    doi: "10.46793/GIRR25.097S",
    citation:
      'Stojanović, K., Pejanović, V., & Dudić, B. (2025). The Role of Urban Agriculture in the More Resilient Urban Discourse. In J. Ignjatović, A. Čorević, & S. Marković (Eds.), Proceedings of the Third International Scientific Conference GIRR 2025, Academy of Applied Studies Šabac, pp. 94–102. ISBN: 978-86-82858-06-5.',
  },
  {
    id: "int-19",
    category: "interdisciplinary",
    year: 2025,
    citation:
      'Pejanović, R., Sedlak, O., & Pejanović, V. (2025). Unsustainable Development and the New Role of Universities. In B. Dudić & J. Premović (Eds.), Proceedings of the Fifth International Scientific Conference (CESGED 2025), Novi Sad, Serbia: FIMEK, pp. 31–39. ISBN: 978-86-82408-58-1.',
  },
  {
    id: "int-20",
    category: "interdisciplinary",
    year: 2025,
    citation:
      'Radović, G., Subić, J., & Pejanović, V. (2025). Agriculture and Tourism in the Function Development of Entrepreneurship in the Republic of Serbia: Opportunities and Limitations. In V. Radić et al. (Eds.), XIV International Scientific Conference "Employment, Education and Entrepreneurship" (Book of Abstracts), Belgrade, Serbia, October 24, 2025, p. 63. ISBN: 978-86-6069-246-9.',
  },
  {
    id: "int-21",
    category: "interdisciplinary",
    year: 2025,
    doi: "10.18485/akademac_nsk.2025.7.ch2",
    citation:
      'Ergunova, O., Somov, A., & Pejanović, V. (2025). From Media Consumption to Professional Competencies: The Role of AI Education in Labor Market Transformation of Megacities. In B. Sančanin & A. Penjišević (Eds.), Proceedings of the VII International Scientific Conference "Artificial Intelligence in Creating Media Content", pp. 26–36.',
  },
  {
    id: "int-22",
    category: "interdisciplinary",
    year: 2025,
    citation:
      'Pejanović, V., Zarić, G., & Radović, G. (2025). Deming\'s Quality Management Principles as a Response to Contemporary Society Challenges. In Z. Punoševac (Ed.), Proceedings of the 27th National and 13th International Scientific Conference "Quality System Condition for Successful Business and Competitiveness", pp. 130–135. ISBN: 978-86-80164-29-8.',
  },
  {
    id: "int-23",
    category: "interdisciplinary",
    year: 2025,
    doi: "10.5937/trendpos2502127P",
    citation:
      'Pejanović, R., & Pejanović, V. (2025). Značaj proučavanja društveno-ekonomske literature za naučno-istraživački i obrazovni rad [The Importance of Studying Socio-Economic Literature for Scientific Research and Educational Work]. Trendovi u poslovanju, 13(26), 127–133.',
  },
  {
    id: "int-24",
    category: "interdisciplinary",
    year: 2025,
    citation:
      'Pejanović, R., Radović, G., & Pejanović, V. (2025). Najvažniji izazov proizvodnja hrane u uslovima klimatskih promena. Poljoprivrednikov poljoprivredni kalendar 2025, Dnevnik-Poljoprivrednik, Novi Sad, pp. 24–27. ISSN: 1450-5436.',
  },
  {
    id: "int-25",
    category: "interdisciplinary",
    year: 2024,
    badges: ["WoS ESCI"],
    featured: true,
    doi: "10.59267/ekoPolj24031017R",
    citation:
      'Radović, G., Subić, J., & Pejanović, V. (2024). Analysis of Implementation of the IPARD II Program in Serbia. Economics of Agriculture (Ekonomika poljoprivrede), 71(3), 1017–1031.',
  },
  {
    id: "int-26",
    category: "interdisciplinary",
    year: 2024,
    doi: "10.24867/FUTURE-BME-2024-031",
    citation:
      'Lazarević, V. (Babić), Pejanović, V., & Prodanović Stamenović, A. (2024). The Concept of Smart Rural Development on the Example of the Municipality of Petrovac na Mlavi. In Proceedings of the First International Conference FUTURE-BME 2024, Faculty of Technical Sciences, University of Novi Sad, pp. 279–285. ISBN: 978-86-6022-723-4.',
  },
  {
    id: "int-27",
    category: "interdisciplinary",
    year: 2024,
    doi: "10.5937/EEE24054P",
    citation:
      'Pejanović, V., Radaković, M., & Radović, G. (2024). Smart and Regenerative Agriculture in the Function of Agricultural Entrepreneurship. In V. Radić, M. Senapathy, & B. Mohsen (Eds.), Proceedings of the 13th International Scientific Conference "Employment, Education and Entrepreneurship" (EEE 2024), pp. 593–603. ISBN: 978-86-6069-225-4.',
  },
  {
    id: "int-28",
    category: "interdisciplinary",
    year: 2024,
    citation:
      'Pejanović, V., Stanojević, B., & Radović, G. (2024). New Technologies in Agriculture and Smart Villages. In J. Subić et al. (Eds.), International Scientific Conference: Sustainable Agriculture and Rural Development IV – Proceedings, Belgrade, Serbia: Institute of Agricultural Economics, pp. 627–637. e-ISBN: 978-86-6269-135-4. ISBN: 978-86-6269-134-7.',
  },
  {
    id: "int-29",
    category: "interdisciplinary",
    year: 2024,
    citation:
      'Pejanović, V., Sovilj, P., & Gazivoda, N. (2024). Process Control in Agroindustry. In Proceedings of the International Scientific Conference: Sustainable Agriculture and Rural Development V (Book of Abstracts), Belgrade, Serbia, December 12–13, 2024, p. 111. ISBN: 978-86-6269-140-8.',
  },
  {
    id: "int-30",
    category: "interdisciplinary",
    year: 2024,
    citation:
      'Stojanović, K., Pejanović, V., & Cogoljević, V. (2024). Green Architecture and Smart Villages. In Proceedings of the International Scientific Conference: Sustainable Agriculture and Rural Development V (Book of Abstracts), Belgrade, Serbia, December 12–13, 2024, p. 105. ISBN: 978-86-6269-140-8.',
  },
  {
    id: "int-31",
    category: "interdisciplinary",
    year: 2024,
    citation:
      'Stojanović, K., Pejanović, V., & Sovilj, P. (2024). The Smart Village and Craft Brewery Concept. In VII Scientific and Professional Symposium with International Participation "Beer, Brewing Materials and Market", Zrenjanin, Serbia, Oct. 24–25, 2024.',
  },
  {
    id: "int-32",
    category: "interdisciplinary",
    year: 2024,
    citation:
      'Pejanović, V. (2024). IT Trends – Knowledge-Based Development. In D. Semenčenko (Ed.), Technology, Culture and Development: Proceedings of the XXX Scientific Conference of International Significance, Belgrade, Serbia: Institute "Mihajlo Pupin", pp. 170–186. ISBN: 978-86-82183-22-8.',
  },
  {
    id: "int-33",
    category: "interdisciplinary",
    year: 2024,
    citation:
      'Pejanović, V. (2024, October 18). The Environmental Consequences of Technological Advancements. Paper presented at the XIII International Forum of Social Entrepreneurs and Investors "INNOSIB – 2024", Omsk, Russia.',
  },
  {
    id: "int-34",
    category: "interdisciplinary",
    year: 2023,
    badges: ["WoS ESCI"],
    featured: true,
    doi: "10.59267/ekopolj2302645r",
    citation:
      'Radović, G., Zejak, D., & Pejanović, V. (2023, June 19). Agricultural Budget in the Function of Organic Agriculture Development in Serbia and Montenegro. Economics of Agriculture (Ekonomika poljoprivrede), 70(2), 645–659.',
  },
  {
    id: "int-35",
    category: "interdisciplinary",
    year: 2023,
    citation:
      'Radović, G., Pejanović, V., & Zejak, D. (2023). Agricultural Insurance: Current Development in Serbia and Montenegro. In J. Subić, P. Vuković, & J. V. Andrei (Eds.), Sustainable Agriculture and Rural Development 3: Thematic Proceedings, Institute of Agricultural Economics, pp. 133–143. e-ISBN: 978-86-6269-124-8. ISBN: 978-86-6269-123-1.',
  },
  {
    id: "int-36",
    category: "interdisciplinary",
    year: 2023,
    citation:
      'Pejanović, V. (2023). The Importance and Role of New Technologies in the Development of Animal Husbandry. In D. Semenčenko & Đ. Kutlača (Eds.), Tehnologija, kultura, razvoj: Tematski zbornik radova XXIX naučnog skupa, Belgrade: Institute "Mihajlo Pupin", p. 92. ISBN: 978-86-82183-21-1.',
  },
  {
    id: "int-37",
    category: "interdisciplinary",
    year: 2023,
    citation:
      'Pejanović, V. (2023). Energy Efficiency of Smart Cities and Villages as the Basis of Sustainable Development and Green Economy. In J. Premović (Ed.), Proceedings of the International Scientific Conference (CESGED 2023), State University of Novi Pazar, pp. 549–558. ISBN: 978-86-81506-23-3.',
  },
  {
    id: "int-38",
    category: "interdisciplinary",
    year: 2023,
    citation:
      'Pejanović, V. (2023). Innovations in Agriculture as a Function of Sustainable Development. In J. Premović (Ed.), Proceedings of the International Scientific Conference (CESGED 2023), State University of Novi Pazar, pp. 233–241. ISBN: 978-86-81506-24-0.',
  },
  {
    id: "int-39",
    category: "interdisciplinary",
    year: 2023,
    doi: "10.58984/smb2302129r",
    citation:
      'Radaković, M., Turčinović, E., & Pejanović, V. (2023, December 2). Holistic Branding of Premium Brands – Example of the Company "Adidas AG". SPORTS, MEDIA AND BUSINESS, 9(2), 129–142.',
  },
  {
    id: "int-40",
    category: "interdisciplinary",
    year: 2022,
    badges: ["SCI/SCIE Q1"],
    featured: true,
    doi: "10.3390/agronomy12112705",
    citation:
      'Djalovic, I., Riaz, M., Akhtar, K., Bekavac, G., Paunovic, A., Pejanovic, V., Zaheer, S., & Prasad, P. V. V. (2022, October 31). Yield and Grain Quality of Divergent Maize Cultivars under Inorganic N Fertilizer Regimes and Zn Application Depend on Climatic Conditions in Calcareous Soil. Agronomy, 12(11), 2705.',
  },
  {
    id: "int-41",
    category: "interdisciplinary",
    year: 2022,
    badges: ["WoS ESCI"],
    featured: true,
    doi: "10.5937/ekopolj2203819u",
    citation:
      'Užar, D., Dunđerski, D., & Pejanović, V. (2022). Consumers\' Intention to Buy Cheeses with Geographical Indications: The Case of Serbia. Economics of Agriculture (Ekonomika Poljoprivrede), 69(3), 819–832.',
  },
  {
    id: "int-42",
    category: "interdisciplinary",
    year: 2022,
    citation:
      'Radović, G., & Pejanović, R. V. (2022). The Importance of Insurance for Greater Profitability of Hop Production in Serbia. In 5th Scientific-Professional Symposium with International Participation "Beer, Brewing Raw Materials and Equipment": Book of Abstracts, Novi Sad, Serbia: Institute of Field and Vegetable Crops, p. 26. ISBN: 978-86-80417-90-5.',
  },
  {
    id: "int-43",
    category: "interdisciplinary",
    year: 2022,
    citation:
      'Eremić-Đođić, J., & Pejanović, V. (2022). Importance of Audit and Accounting Standards for Craft Breweries. In Book of Abstracts of the 5th Scientific-Professional Symposium "Beer, Brewing Raw Materials and Equipment", Zrenjanin, Serbia: Institute of Field and Vegetable Crops, pp. 16–17. ISBN: 978-86-80417-90-5.',
  },
];

export const allPublications: Publication[] = [
  ...eecsPublications,
  ...interdisciplinaryPublications,
];
