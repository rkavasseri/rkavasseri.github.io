/**
 * Publications and presentations from the author's Google Sites archive,
 * the official Defense TechConnect 2026 poster program, and coauthor records.
 * Additional links were matched using ORCID, publisher metadata, and the
 * coauthor's publications page: https://dejazzer.com/publications.html
 *
 * Preserve the original citations, order, and year groupings pending a separate
 * bibliographic review. The 2007 group includes citations dated 2006, the 2003
 * group includes a January 2004 citation, and "< 2001" includes a 2001 paper.
 * DOI links use the canonical HTTPS resolver; other destinations are retained.
 */
export type PublicationSegment =
  | string
  | { text: string; href: string; ariaLabel?: string };

export interface PublicationYear {
  year: string;
  publications: PublicationSegment[][];
}

export const publicationArchiveSource =
  "https://sites.google.com/site/rkavasseri/pubs";

export const recentPublicationYears: PublicationYear[] = [
  {
    year: "2026",
    publications: [
      [
        "R. Kavasseri, \"",
        {
          text: "Seahound: AIS-Denied Maritime Domain Awareness from Open SAR",
          href: "https://events.techconnect.org/DTCFall/partner/abstract/poster.php?i=147",
        },
        "\", Defense TechConnect, 2026. Poster presentation, AI, Cyber & Digital Solutions. South Dakota State University.",
      ],
    ],
  },
];

export const publicationArchive: PublicationYear[] = [
  {
    year: "2018",
    publications: [
      ["A. Bannerjee, N. R. Chaudhuri, and R. G. Kavasseri, \"A Novel H∞ Mixed Sensitivity-based Approach for Robust Damping of Inter-area Oscillations through MTDC grids in AC Systems \" (to appear), IEEE Transactions on Power Delivery, 2018."],
      ["K. Mahapatra, N. R. Chaudhuri, R. G. Kavasseri and S. Brahma, \"Online Analytical Characterization of Outliers in Synchrophasor Measurements: A Singular Value Perturbation Viewpoint, (to appear), IEEE Transactions on Power Systems.", " ", {"text": "DOI", "href": "https://doi.org/10.1109/tpwrs.2017.2771782", "ariaLabel": "Publisher record: Online Analytical Characterization of Outliers in Synchrophasor Measurements: A Singular Value Perturbation Viewpoint"}],
    ],
  },
  {
    year: "2017",
    publications: [
      ["Y. Cui and R. G. Kavasseri , “Particle Filter-based Dual Estimation for Synchronous Generators”, IET Transactions on Generation, Transmission and Distribution, 11(7), 2017, pp: 1701-1708.", " ", {"text": "DOI", "href": "https://doi.org/10.1049/iet-gtd.2016.1294", "ariaLabel": "Publisher record: Particle filter-based dual estimation for synchronous generators"}],
      ["Y. Cui, R. G. Kavasseri, and S. Brahma, Dynamic State Estimation Assisted Out-of-Step Detection for Generators Using Angular Difference\", IEEE Transactions on Power Delivery, 32(3), 2017, pp: 1441-1449.", " ", {"text": "DOI", "href": "https://doi.org/10.1109/tpwrd.2016.2615594", "ariaLabel": "Publisher record: Dynamic State Estimation Assisted Out-of-Step Detection for Generators Using Angular Difference"}],
      ["S. Brahma, R.G. Kavasseri, H.Cao, N.R. Chaudhuri, T. Alexopoulus, and Y.Cui, \"Real Time Identification of Dynamic Events in Power Systems using PMU data and Potential Applications - Models, Promises, and Challenges” IEEE Transactions on Power Delivery,2017, pp: 294-301.", " ", {"text": "DOI", "href": "https://doi.org/10.1109/tpwrd.2016.2590961", "ariaLabel": "Publisher record: Real-Time Identification of Dynamic Events in Power Systems Using PMU Data, and Potential Applications-Models, Promises, and Challenges"}],
      ["S. Vyas, R. Kumar, R. Kavasseri,\"Data Analytics and Computational Methods for Anti-islanding of Renewable Energy Based Distributed Generators in Power Grids\", Renewable and Sustainable Energy Reviews, Elsevier, vol. 69, 2017, pp: 493–502.", " ", {"text": "DOI", "href": "https://doi.org/10.1016/j.rser.2016.11.116", "ariaLabel": "Publisher record: Data analytics and computational methods for anti-islanding of renewable energy based Distributed Generators in power grids"}],
      ["K. Mahapatra, N. R. Chaudhuri, and R. G. Kavasseri, ``Online Bad Data Outlier Detection in PMU Measurements using PCA Feature-driven ANN Classifiers\", Proc. IEEE Power Engineering Society General Meeting, July 16-20, Chicago, 2017.", " ", {"text": "DOI", "href": "https://doi.org/10.1109/pesgm.2017.8273997", "ariaLabel": "Publisher record: Online bad data outlier detection in PMU measurements using PCA feature-driven ANN classifier"}],
      ["A. Motasem and R. G. Kavasseri, \"Characterization of Forward Electricity Market Price Variations and Price-Responsive Demands\", Proc. IEEE GreenTech, March 29-31, Denver, 2017.", " ", {"text": "DOI", "href": "https://doi.org/10.1109/greentech.2017.37", "ariaLabel": "Publisher record: Characterization of Forward Electricity Market Price Variations and Price-Responsive Demands"}],
      ["H. Al-Bataineh and R. G. Kavasseri, \"Islanding Detection with Data Mining Methods - A Comparative Study\", Proc. IEEE GreenTech, March 29-31, Denver, 2017.", " ", {"text": "DOI", "href": "https://doi.org/10.1109/greentech.2017.21", "ariaLabel": "Publisher record: Islanding Detection with Data Mining Methods - A Comparative Study"}],
      ["P. Rogers R. Kavasseri, S. C. Smith, \"An FPGA-in the Loop Approach for HDL Motor Controller Verification\" , IEEE International Conference on Reconfigurable Computing and FPGAs, Cancun, Mexico, 2017.", " ", {"text": "DOI", "href": "https://doi.org/10.1109/reconfig.2017.8279774", "ariaLabel": "Publisher record: An FPGA-in-the-loop approach for HDL motor controller verification"}],
    ],
  },
  {
    year: "2016",
    publications: [
      ["S. Vyas, R. Kumar, R. Kavasseri, \"Multivariate Statistics and Supervised Learning for Predictive Detection of Unintentional Islanding in Grid-Tied Solar PV Systems\", Applied Computational Intelligence and Soft Computing, Hindawi, Vol: 2016, 2016, pp: 1-10.", " ", {"text": "DOI", "href": "https://doi.org/10.1155/2016/3684238", "ariaLabel": "Publisher record: Multivariate Statistics and Supervised Learning for Predictive Detection of Unintentional Islanding in Grid-Tied Solar PV Systems"}],
      ["Y. Cui, R. G. Kavasseri, and N. R. Chaudhuri, “Modeling and Simulation of Dynamic Communication Latency and Data Aggregation for Wide-Area Applications”, Workshop on Modeling and Simulation of Cyber-Physical Energy Systems (MSCPES),CPS Week, Vienna, Austria, 2016.", " ", {"text": "DOI", "href": "https://doi.org/10.1109/mscpes.2016.7480225", "ariaLabel": "Publisher record: Modeling and simulation of dynamic communication latency and data aggregation for wide-area applications"}],
      ["R. G. Kavasseri, Y.Cui and N. R. Chaudhuri,“A Supervisory Approach towards Cyber-Secure Generator Protection”, Joint Workshop on Cyber-Physical Security and Resilience in Smart Grids, CPS Week, Vienna, Austria, 2016", " ", {"text": "DOI", "href": "https://doi.org/10.1109/cpsrsg.2016.7684099", "ariaLabel": "Publisher record: A supervisory approach towards cyber-secure generator protection"}],
      ["Y.Cui, R.G.Kavasseri and S.Brahma,“Dynamic State Estimation Assisted Posturing for Generator Out-of-step Protection”, Proceedings of the IEEE PES General Meeting, Boston, MA, 2016", " ", {"text": "DOI", "href": "https://doi.org/10.1109/pesgm.2016.7741957", "ariaLabel": "Publisher record: Dynamic state estimation assisted posturing for generator out-of-step protection"}],
      ["N. V. Acharya and R. G. Kavasseri, “A faster continuation power flow in rectangular coordinates for voltage stability assessment”, Proceedings of the IEEE PES General Meeting, Boston, MA, 2016", " ", {"text": "DOI", "href": "https://doi.org/10.1109/pesgm.2016.7741962", "ariaLabel": "Publisher record: A faster continuation power flow in rectangular coordinates for voltage stability assessment"}],
      ["K. Mahapatra, N. R. Chaudhuri and R. G. Kavasseri, “Bad Data Detection in PMU Measurements using Principal Component Analysis”, Proceedings of the 48 (NAPS) North American Power Sym- posium, Denver, 2016.", " ", {"text": "DOI", "href": "https://doi.org/10.1109/naps.2016.7747928", "ariaLabel": "Publisher record: Bad data detection in PMU measurements using principal component analysis"}],
      ["P. Rogers, R. G. Kavasseri, and S. C. Smith, “An FPGA-based design for joint control and moni- toring of Permanent Magnet Synchronous Motors”, Proceedings of 11 Reconfig, Cancun, Mexico, 2016.", " ", {"text": "DOI", "href": "https://doi.org/10.1109/reconfig.2016.7857152", "ariaLabel": "Publisher record: An FPGA-based design for joint control and monitoring of permanent magnet synchronous motors"}],
    ],
  },
  {
    year: "2015",
    publications: [
      ["Y. Cui and R. G. Kavasseri , “A Particle Filter for Dynamic State Estimation in Multi-Machine Systems With Detailed Models”, IEEE Transactions on Power Systems, 30(6), pp: 3377 - 3385, Nov 2015.", " ", {"text": "DOI", "href": "https://doi.org/10.1109/tpwrs.2014.2387792", "ariaLabel": "Publisher record: A Particle Filter for Dynamic State Estimation in Multi-Machine Systems With Detailed Models"}],
      ["C. A. Mehmood and R.G.Kavasseri,“On the Use of Fractional-Order Controllers for Performance Improvements in AC Drives”, Electric Components and Power Systems, 43(5), pp: 485-490, 2015.", " ", {"text": "DOI", "href": "https://doi.org/10.1080/15325008.2014.986777", "ariaLabel": "Publisher record: On the use of fractional-order controllers for performance improvements in AC drives"}],
    ],
  },
  {
    year: "2014",
    publications: [
      ["M. Zare, R. G. Kavasseri, and C. Ababei, ", "FPGA-based design and implementation of direct torque control for induction machines", ", IEEE Int. Conf. on Reconfigurable Computing and FPGAs (ReConFig), Cancun, Mexico, Dec. 2014.", " ", {"text": "DOI", "href": "https://doi.org/10.1109/reconfig.2014.7032520", "ariaLabel": "Publisher record: FPGA-based design and implementation of direct torque control for induction machines"}, " ", {"text": "PDF", "href": "https://dejazzer.com/doc/2014_reconfig_torque.pdf", "ariaLabel": "PDF: FPGA-based design and implementation of direct torque control for induction machines"}],
      ["O.P. Dahal, S. Brahma, H. Cao and R. G. Kavasseri, \"Evaluating Performance of Classifiers for Supervisory Protection using Disturbance Data from Phasor Measurement Units\", Proc. IEEE PES Innovative Smart Grid Technologies (ISGT), October 12-15, 2014, Istanbul, Turkey.", " ", {"text": "DOI", "href": "https://doi.org/10.1109/isgteurope.2014.7028892", "ariaLabel": "Publisher record: Evaluating performance of classifiers for supervisory protection using disturbance data from phasor measurement units"}],
      ["Si. Liu, B. Gou and R. G. Kavasseri, \"", {"text": "Power-Line Communication Channel Characteristics under Transient Model", "href": "https://doi.org/10.1109/TPWRD.2014.2306259"}, "\", IEEE Transactions on Power Delivery, 2014."],
      ["Bei Gou and R. G. Kavasseri, \"", {"text": "Unified PMU Placement for Observability and Bad Data Detection in State Estimation", "href": "https://doi.org/10.1109/TPWRS.2014.2307577"}, "\", IEEE Transactions on Power Systems, 2014."],
      ["R. G. Kavasseri, Y. Cui and S. Brahma, \"A New Approach for Event Detection based on Energy Functions\", (Best Papers on Power Systems Modeling and Analysis), Proc. IEEE PES General Meeting, National Harbor, MD, July 27-31, 2014.", " ", {"text": "DOI", "href": "https://doi.org/10.1109/pesgm.2014.6939804", "ariaLabel": "Publisher record: A new approach for event detection based on energy functions"}],
      ["M. A. Rahman, E. Al-Shaer and R. G. Kavasseri, \"", {"text": "Formal Model of the Impact of Stealthy Attacks on Optimal Power Flow in Power Grids", "href": "https://doi.org/10.1109/ICCPS.2014.6843721"}, "\", Proc. IEEE/ ACM International Conference on Cyber-Physical Systems (ICCPS), CPSWeek, (acceptance rate: 24 %), Berlin, Germany, Apr. 14-17, 2014."],
      ["M. A. Rahman, E. Al-Shaer and R. G. Kavasseri, \"Impact Analysis of Topology Poisoning Attacks on Economic Operation of the Smart Power Grid\", The 34th International Conference on Distributed Computing Systems (ICDCS), (acceptance rate: 13 %), Madrid, Spain, June 30-July 3, 2014.", " ", {"text": "DOI", "href": "https://doi.org/10.1109/icdcs.2014.72", "ariaLabel": "Publisher record: Impact Analysis of Topology Poisoning Attacks on Economic Operation of the Smart Power Grid"}],
      ["M. A. Rahman, E. Al-Shaer and R. G. Kavasseri, \"Security Threat Analytics and Countermeasure Synthesis for Power System State Estimation\", Proc. The 44th IEEE/IFIP International Conference on Dependable Systems and Networks (DSN), (acceptance rate: 30%), Atlanta, Georgia, June 23-26, 2014.", " ", {"text": "DOI", "href": "https://doi.org/10.1109/dsn.2014.29", "ariaLabel": "Publisher record: Security Threat Analytics and Countermeasure Synthesis for Power System State Estimation"}],
      ["C. Ababei, R. Kavasseri, and M. Zare, Net reordering and multicommodity flow based global routing for FPGAs, IEEE Int. Conf. on Reconfigurable Computing and FPGAs (ReConFig), Cancun, Mexico, Dec. 2014.", " ", {"text": "PDF", "href": "https://dejazzer.com/doc/2014_reconfig_reordering.pdf", "ariaLabel": "PDF: Net reordering and multicommodity flow based global routing for FPGAs"}],
    ],
  },
  {
    year: "2013",
    publications: [
      ["Rajesh G. Kavasseri, (Invited contribution), \"Position paper for the NSF 2013 National Workshop on Energy Cyber-Physical Systems\", Arlington, Virginia, December 2013."],
      ["H. S. Kia, M.A. Zare, Rajesh G. Kavasseri and C. Ababei, \"", {"text": "Dynamic Simulation of Direct Torque Control of Induction Motors with FPGA based accelerators", "href": "https://doi.org/10.1109/ReConFig.2013.6732281"}, "\", Proc. ReConFig 2013, Dec. 2013, Cancun, Mexico.", " ", {"text": "PDF", "href": "https://dejazzer.com/doc/2013_reconfig.pdf", "ariaLabel": "PDF: Dynamic simulation of direct torque control of induction motors with FPGA based accelerators"}],
      ["Raj S. Katti, Rucha Sule and Rajesh G. Kavasseri, WiP: ", {"text": "Multicast Authentication in the Smart Grid with One-Time Signatures from Sigma-Protocols", "href": "https://doi.org/10.1109/ICCPS.2013.6604018"}, ", Proc. 4 IEEE/ACM International Conference on Cyber-Physical Systems (ICCPS), CPSWeek, April 8-11, 2013, Philadelphia, PA."],
      ["R. Aghatehrani and Rajesh. G. Kavasseri, \"", {"text": "Sensitivity Analysis based Sliding ModeControl for Voltage Regulation in Microgrids", "href": "https://doi.org/10.1109/TSTE.2012.2197870"}, "\", IEEE Trans. on Sustainable Energy, 4(1), Jan 2013, pp: 50-57."],
    ],
  },
  {
    year: "2012",
    publications: [
      ["B. Gou and Rajesh. G. Kavasseri, \"", {"text": "A Pre-Procedure for Bad Data Detection Using PMU Measurements", "href": "https://doi.org/10.1109/PESGM.2012.6345554"}, "\", Proc. IEEE PES General Meeting (PESGM), San Diego, July 2012."],
      ["R. Sule, R. S. Katti and Rajesh. G. Kavasseri, \"", {"text": "A variable length fast Message Authentication Code for secure communication in smart grids", "href": "https://doi.org/10.1109/PESGM.2012.6345622"}, "\", Proc. IEEE PES General Meeting (PESGM), San Diego, July 2012."],
    ],
  },
  {
    year: "2011",
    publications: [
      ["Rajesh G. Kavasseri and S. Srinivasan, \"", {"text": "Joint Placement of Phasor and Conventional Power Flow Measurements for Fault Observability of Power Systems\" ", "href": "https://doi.org/10.1049/iet-gtd.2010.0791"}, ", IET Transactions on Generation, Transmission and Distribution, 5(10), 2011, pp: 1019-1024."],
      ["C. Ababei and Rajesh G. Kavasseri, \"", {"text": "Efficient Network Reconfiguration using minimum cost maximum flow based branch exchanges and random walks based loss estimations\", ", "href": "https://doi.org/10.1109/TPWRS.2010.2052076"}, "IEEE Trans. on Power Systems, 26(1), pp: 30-37, Feb 2011.", " ", {"text": "PDF", "href": "https://dejazzer.com/doc/2010_tpwrs.pdf", "ariaLabel": "PDF: Efficient network reconfiguration using minimum cost maximum flow based branch exchanges and random walks based loss estimations"}],
      ["R. Aghatehrani and Rajesh G. Kavasseri, \"", {"text": "Reactive Power Management of a DFIG Wind System in Microgrids Based on Voltage Sensitivity Analysis\",", "href": "https://doi.org/10.1109/TSTE.2011.2159745"}, " IEEE Transactions on Sustainable Energy, 2(4), Oct 2011, pp: 451-458."],
      ["Rajesh G. Kavasseri and S. K. Srinivasan, \"", {"text": "Joint Placement of Phasor and Power Flow Measurements for Observability of Power Systems", "href": "https://doi.org/10.1109/TPWRS.2011.2130544"}, "\", IEEE Transactions on Power Systems, 26(4), 2011, pp: 1929-1936."],
      ["R. Aghatehrani and Rajesh G. Kavasseri, \"", {"text": "Sliding Mode Control Approach for Voltage Regulation in Microgrids with DFIG Based Wind Generation\",", "href": "https://doi.org/10.1109/PES.2011.6039378"}, " Proc. IEEE PES General Meeting (PESGM), Detroit, July 2011."],
    ],
  },
  {
    year: "2010",
    publications: [
      ["Lingling Fan, Rajesh G. Kavasseri, Z. Miao and Chanxia Zhu, \"", {"text": "Modeling of DFIG-based Wind Farms for SSR Analysis", "href": "https://doi.org/10.1109/TPWRD.2010.2050912"}, "\", IEEE Trans. on Power Delivery, 25(4), pp: 2073-2082, Oct 2010."],
      ["R. S. Katti, Rajesh G. Kavasseri, and V. Sai, \"", {"text": "Pseudorandom Bit Generation using Coupled Congruential Generators", "href": "https://doi.org/10.1109/TCSII.2010.2041813"}, "\", IEEE Trans. on Circuits and Systems II, 25(1), March 2010, pp: 203-207."],
      ["Lingling Fan, S. Yuvarajan and Rajesh G. Kavasseri, \"", {"text": "Harmonic Analysis of a DFIG for Wind Energy Conversion System", "href": "https://doi.org/10.1109/TEC.2009.2032594"}, "\",IEEE Trans. on Energy Conversion, 25(1), March 2010, pp: 181-190."],
      ["Rajendra Katti and Rajesh G. Kavasseri, “Nonce Generation for the Digital Signature Standard\", International Journal of Network Security, 11(1), July 2010, pp: 23-32."],
      ["Cristinel Ababei and Rajesh Kavasseri,", {"text": " \"Efficient Extreme Event Screening for Power Systems Using Constrained and Unbalanced Partitioning\"", "href": "https://doi.org/10.1109/PES.2010.5588052"}, " Proc. IEEE PES General Meeting (PESGM), Minneapolis, MN, July 2010.", " ", {"text": "PDF", "href": "https://dejazzer.com/doc/2010_PESGM.pdf", "ariaLabel": "PDF: Efficient extreme event screening for power systems using constrained and unbalanced partitioning"}],
      ["R. Aghatehrani, Rajesh G. Kavasseri and R. Thapa, \"", {"text": "Power Smoothing of the DFIG Wind Turbine Using a Small Energy Storage Device", "href": "https://doi.org/10.1109/PES.2010.5589698"}, "\", Proc. IEEE PES General Meeting (PESGM), Minneapolis, MN, July 2010."],
      ["Cristinel Ababei and Rajesh Kavasseri, \"", {"text": "Speeding-up Network Reconfiguration by Minimum Cost Maximum Flow Based Branch Exchanges", "href": "https://doi.org/10.1109/TDC.2010.5484268"}, "\",Proc. IEEE PES Transmission and Distribution Conference and Exposition (T&D), New Orleans, LA, Apr. 2010.", " ", {"text": "PDF", "href": "https://dejazzer.com/doc/2010_PESTD.pdf", "ariaLabel": "PDF: Speeding-up network reconfiguration by minimum cost maximum flow based branch exchanges"}],
      ["P. Ranganathan and R. G. Kavasseri, \" ", {"text": "Flickermeter Design: An Improved Method to evaluate Short term Flicker Severity Index (Pst) using Walsh Hadamard Transform (WHT)", "href": "https://doi.org/10.1109/APPEEC.2010.5449276"}, "\", Proc. Asia Pacific Power and Energy Engineering Conference, Chengdu, China, March 2010."],
    ],
  },
  {
    year: "2009",
    publications: [
      ["S. M. Brahma, P. L. De Leon and Rajesh G. Kavasseri, \"", {"text": "Investigating the Option of Removing Anti-Aliasing Filter From Digital Relays", "href": "https://doi.org/10.1109/TPWRD.2009.2028802"}, ",\" IEEE Trans. Power Delivery, 24(4), Apr. 2009, pp: 1864-1868."],
      ["Rajesh G. Kavasseri and K. Seetharaman, \"", {"text": "Day Ahead Wind Speed Forecasting using f-ARIMA models", "href": "https://doi.org/10.1016/j.renene.2008.09.006"}, "\" Renewable Energy, 34(5), May 2009, pp: 1388-1393."],
      ["Lingling Fan, Rajesh G. Kavasseri, H. Yin, C. Zhu, and Q. Hu, “", {"text": "Control of Doubly Fed Induction Generator for Rotor Current Harmonics Elimination", "href": "https://doi.org/10.1109/PES.2009.5275382"}, "\", Proc. IEEE Power & Energy Society General Meeting (PESGM), 2009."],
      ["R. Aghatehrani, Lingling Fan, Rajesh G. Kavasseri, “", {"text": "Coordinated Reactive Power Control of DFIG Rotor and Grid Sides Converters", "href": "https://doi.org/10.1109/PES.2009.5275235"}, ",” Proc. IEEE Power & Energy Society General Meeting (PESGM), 2009."],
      ["Lingling Fan, Haiping Yin, and Rajesh G. Kavasseri, “", {"text": "Negative Sequence Compensation Techniques of DFIG-based Wind Energy Systems under Unbalanced Grid Conditions", "href": "https://doi.org/10.1109/PEMWA.2009.5208402"}, "\", Proc. IEEE Symposium on Power Electronics and Machines in Wind Applications (PEMWA), 2009."],
    ],
  },
  {
    year: "2008",
    publications: [
      ["Rajesh Kavasseri and P. Nag, \"An Algebraic Geometric Approach to Analyze Static Voltage Collapse in a Simple Power System Model\", Proc. NPSC 2008, IIT-Mumbai, India."],
      ["S. Brahma and Rajesh Kavasseri, \"", {"text": "Investigating the Performance of Discrete Wavelet Transform for Phasor Estimation in Digital Relays", "href": "https://doi.org/10.1109/PES.2008.4596113"}, "\", Proc. IEEE Power Engineering Society General Meeting (PESGM), 2008, Pittsburgh, PA."],
      ["L. Fan, Rajesh Kavasseri, Zhixin Miao, Dale Osborn, Terry Bilke, \"", {"text": "Identification of System Wide Disturbances Using Synchronized Phasor Data and Ellipsoid Method", "href": "https://doi.org/10.1109/PES.2008.4596721"}, "\", Proc. IEEE Power Engineering Society General Meeting (PESGM)2008, Pittsburgh, PA."],
      ["R. S. Katti and Rajesh G. Kavasseri, \"", {"text": "Secure pseudo-random bit sequence generation using coupled linear congruential generators", "href": "https://doi.org/10.1109/ISCAS.2008.4542071"}, "\", Proc. IEEE International Symposium on Circuits and Systems (ISCAS), 18-21 May 2008, Seattle, WA, pp: 2929 - 2932"],
    ],
  },
  {
    year: "2007",
    publications: [
      ["Rajesh G. Kavasseri and P Nag, \"", {"text": "A Computational Algebraic Geometry Based Global Optimization Technique to Address Economic Dispatch", "href": "https://doi.org/10.1109/PES.2007.386198"}, "\", Proc. IEEE Power Engineering Society, General Meeting (PESGM), Tampa, FL (2007)."],
      ["Rajesh G. Kavasseri and R. Nagarajan, \"", {"text": "A Qualitative Analysis of Boundary Layer Wind Speed Records", "href": "http://arxiv.org/pdf/physics/0604022"}, "\" Fluctuations and Noise Letters\",Vol.2, No.2, pp: 201-213, June 2006."],
      ["Rajesh G. Kavasseri and R. Nagarajan, \"Synchronization in Electrically Coupled Neural Networks\", Complex Systems, 16(4), 2006.", " ", {"text": "DOI", "href": "https://doi.org/10.25088/ComplexSystems.16.4.369", "ariaLabel": "Publisher record: Synchronization in Electrically Coupled Neural Networks"}, " ", {"text": "PDF", "href": "https://content.wolfram.com/sites/13/2023/02/16-4-6.pdf", "ariaLabel": "PDF: Synchronization in Electrically Coupled Neural Networks"}],
      ["Rajesh G. Kavasseri, \"Analysis of Subharmonic Oscillations in a Ferroresonant Circuit\", International Journal of Electric Power and Energy Systems,28(3) pp: 207-214, March 2006.", " ", {"text": "DOI", "href": "https://doi.org/10.1016/j.ijepes.2005.11.010", "ariaLabel": "Publisher record: Analysis of subharmonic oscillations in a ferroresonant circuit"}],
      ["P. Nag and Rajesh G. Kavasseri, \"A note on the global controllability of a class of planar nonlinear systems\", Proc. 43rd Annual Technical Meeting of the Society of Engineering Science at Penn State Univ.,Pennsylvania, August 2006."],
    ],
  },
  {
    year: "2005",
    publications: [
      ["Rajesh G. Kavasseri ", {"text": "\"Delay Induced Oscillations in a Fundamental Power System Model\",", "href": "http://arxiv.org/pdf/nlin/0604006.pdf"}, " ", {"text": "Nonlinear Phenomena in Complex Systems\",", "href": "http://www.j-npcs.org/abstracts/vol2005/v8no1/v8no1p62.html"}, ".Vol.8, No.1 pp : 62-67, 2005."],
      ["R. Nagarajan and Rajesh G. Kavasseri, \"Minimizing the effect of periodic and quasi-periodic trends in detrended fluctuation analysis of long range correlated noise\", Chaos, Solitons and Fractals, 26(3), pp : 777-784, 2005.", " ", {"text": "DOI", "href": "https://doi.org/10.1016/j.chaos.2005.01.036", "ariaLabel": "Publisher record: Minimizing the effect of periodic and quasi-periodic trends in detrended fluctuation analysis"}],
      ["R. Nagarajan and Rajesh G. Kavasseri, \"", {"text": "Minimizing the effect of trends on detrended fluctuation analysis of long range correlated noise", "href": "http://arxiv.org/pdf/cond-mat/0412732"}, "\" , Physica A, vol. 354, pp: 182-198, (Aug 15, 2005).", " ", {"text": "DOI", "href": "https://doi.org/10.1016/j.physa.2005.01.041", "ariaLabel": "Publisher record: Minimizing the effect of trends on detrended fluctuation analysis of long-range correlated noise"}],
      ["Rajesh G. Kavasseri and R. Nagarajan, ", {"text": "\"A Multifractal Description of Wind Speed Records\",", "href": "http://arxiv.org/pdf/cond-mat/0411534.pdf"}, " Chaos, Solitons and Fractals.Vol. 24, No.1 pp : 165 - 173, 2005.", " ", {"text": "DOI", "href": "https://doi.org/10.1016/s0960-0779(04)00533-8", "ariaLabel": "Publisher record: A multifractal description of wind speed records"}],
      ["R. Nagarajan and Rajesh G. Kavasseri,", {"text": " \"Minimizing the effect of sinusoidal trends in detrended fluctuation analysis\",", "href": "http://arxiv.org/abs/cond-mat/0411543"}, "International Journal of Bifurcations and Chaos, Vol.15, no.2, pp: 1767-1763, 2005", " ", {"text": "DOI", "href": "https://doi.org/10.1142/s021812740501279x", "ariaLabel": "Publisher record: Minimizing the effect of sinusoidal trends in detrended fluctuation analysis"}],
    ],
  },
  {
    year: "2004",
    publications: [
      ["Rajesh G. Kavasseri and R. Nagarajan, \"", {"text": "Evidence of Crossover Phenomena in Wind Speed Data", "href": "http://arxiv.org/abs/physics/0411194"}, "\", IEEE Transactions on Circuits and Systems : Part I : Fundamental Theory and Applications.Vol.51 (11), pp : 2255-2262, November 2004.", " ", {"text": "DOI", "href": "https://doi.org/10.1109/tcsi.2004.836846", "ariaLabel": "Publisher record: Evidence of Crossover Phenomena in Wind-Speed Data"}],
      ["Rajesh G. Kavasseri, \"Steady State Analysis of Induction Generator Infinite Bus Systems,\" International Journal of Power and Energy Systems, 2004."],
      ["V. Venkatasubramanian and Rajesh G. Kavasseri \"", {"text": "Direct Computation of Generator Internal Dynamic States from Terminal Measurements", "href": "https://doi.org/10.1109/HICSS.2004.1265193"}, ",\" Proc. 37'th Hawaii International Conference on System Sciences. ,Big Island, Hawaii, January 2004."],
    ],
  },
  {
    year: "2003",
    publications: [
      ["Rajesh G. Kavasseri, \"Bifurcations in a Synaptically Coupled Morris-Lecar Neuron Model\", Proc. Hawaii International Conference on Sciences Honolulu, Hawaii, January 2004."],
      ["Prakash Ranganathan and Rajesh G. Kavasseri, \"A method for Flicker Severity Evaluation using the Hadamard Transform,\" Proc. Frontiers of Power,Stillwater, Oklahoma, September 2003."],
      ["Rajesh G. Kavasseri, \"Analytical Prediction of Subharmonic Oscillations in a Ferroresonant Circuit,\" Proc. 35th North American Power Symposium,Rolla, Missouri, October 2003"],
      ["Rajesh G. Kavasseri \"Steady State Analysis of an Induction Generator Infinite Bus System,\" Proc. IASTED International Conf. on Power and Energy Systems,Marbella, Spain, September 2003."],
    ],
  },
  {
    year: "< 2001",
    publications: [
      ["Rajesh G. Kavasseri and K. R. Padiyar \"Analysis of Bifurcations in a Power System Model with Excitation Limits\" International Journal of Bifurcations and Chaos, Vol.11 (9), 2001, pp : 2509 - 2517.", " ", {"text": "DOI", "href": "https://doi.org/10.1142/s0218127401003553", "ariaLabel": "Publisher record: Analysis of bifurcations in a power system model with excitation limits"}],
      ["(K. G. Rajesh) Rajesh G. Kavasseri and K. R. Padiyar,\"", {"text": "Bifurcation Analysis of a three node power system with detailed models", "href": "https://doi.org/10.1016/S0142-0615(99)00002-2"}, "\",International Journal of Electrical Power and Energy Systems,21 (5), 2000, pp : 375-393."],
      ["(K. G. Rajesh) Rajesh G. Kavasseri, \"Expert systems: their implications and applications for power systems \" IEEE Potentials Vol. 16, No. 2, April-May 1997, pp : 35- 37.", " ", {"text": "DOI", "href": "https://doi.org/10.1109/45.580448", "ariaLabel": "Publisher record: Expert systems: their implications and applications for power systems"}],
    ],
  },
];

export const publicationYears = [
  ...recentPublicationYears,
  ...publicationArchive,
];

export const publicationCount = publicationYears.reduce(
  (count, group) => count + group.publications.length,
  0,
);
