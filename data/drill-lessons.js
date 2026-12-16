// Which course each seminar/tutoring exercise practises (the Exercises page groups by course).
window.HUB_DRILL_LESSON = Object.assign(window.HUB_DRILL_LESSON || {}, {
  // Seminar 1: ordered pairs and tuples
  "s1-o1": "c1", "s1-o2": "c1", "s1-1": "c1", "s1-2": "c1",
  "s1:0": "c1", "s1:1": "c1", "s1:2": "c1", "s1:3": "c1", "s1:4": "c1", "s1:5": "c1",
  "s1:6": "c1", "s1:7": "c1", "s1:8": "c1", "s1:9": "c1", "s1:10": "c6",
  // Seminar 2: counting maps, injective/surjective, images and preimages
  "s2-o1": "c5", "s2-o2": "c5", "s2-o3": "c5", "s2-o4": "c5",
  "s2-o5": "c3", "s2-o6": "c3", "s2-o7": "c3", "s2-o8": "c3",
  "s2-o9": "c4", "s2-o10": "c4", "s2-o11": "c4", "s2-1": "c4", "s2-2": "c5",
  "s2:11": "c5", "s2:12": "c5", "s2:13": "c5", "s2:14": "c5", "s2:15": "c5", "s2:16": "c5", "s2:17": "c5",
  "s2:18": "c3", "s2:19": "c3", "s2:20": "c3",
  "s2:21": "c4", "s2:22": "c4", "s2:23": "c4", "s2:24": "c4", "s2:25": "c4",
  // Seminar 3: bijections and inverses, relations, equivalence classes
  "s3-o1": "c3", "s3-o2": "c3", "s3-o3": "c4", "s3-o4": "c7", "s3-o5": "c7", "s3-o6": "c8", "s3-o7": "c8",
  "s3:26": "c3", "s3:27": "c3", "s3:28": "c4",
  "s3:29": "c7", "s3:30": "c7", "s3:31": "c7", "s3:32": "c7", "s3:33": "c7", "s3:34": "c7",
  "s3:35": "c8", "s3:36": "c8", "s3:37": "c8", "s3:38": "c8",
  // Seminar 4: equivalence classes, divisibility order, Hasse diagrams
  "s4-o1": "c8", "s4-o2": "c8", "s4-o3": "c8", "s4-o4": "c10", "s4-o5": "c9", "s4-o6": "c10", "s4-o7": "c9",
  "s4-1": "c9", "s4-2": "c9",
  "s4:39": "c8", "s4:40": "c8", "s4:41": "c8", "s4:42": "c8", "s4:43": "c8", "s4:44": "c8", "s4:45": "c8",
  "s4:46": "c10", "s4:47": "c9", "s4:48": "c9", "s4:49": "c9", "s4:50": "c9", "s4:51": "c9", "s4:52": "c11",
  // Seminar 5: Euclid, Bezout, Euler's phi
  "s5-o1": "c11", "s5-o2": "c11", "s5-o3": "c11", "s5-o4": "c11", "s5-o5": "c11", "s5-o6": "c13", "s5-o7": "c13",
  "s5:53": "c11", "s5:54": "c11", "s5:55": "c11", "s5:56": "c11", "s5:57": "c11", "s5:58": "c11", "s5:59": "c11",
  "s5:60": "c13", "s5:61": "c13", "s5:62": "c11", "s5:63": "c11",
  // Seminar 6: units of Zn, powers modulo n
  "s6-o1": "c11", "s6-o2": "c13", "s6-o3": "c13", "s6-o4": "c13", "s6-o5": "c13", "s6-o6": "c13",
  "s6:64": "c13", "s6:65": "c13", "s6:66": "c13", "s6:67": "c13", "s6:68": "c13", "s6:69": "c13",
  "s6:70": "c13", "s6:71": "c13", "s6:72": "c13", "s6:73": "c11", "s6:74": "c13",
  // Seminar 7: remainders, roots, factoring polynomials
  "s7-o1": "c15", "s7-o2": "c15", "s7-o3": "c15", "s7-o4": "c15", "s7-o5": "c15", "s7-o6": "c16", "s7-o7": "c15", "s7-o8": "c15",
  "s7:75": "c15", "s7:76": "c15", "s7:77": "c15", "s7:78": "c15", "s7:79": "c15", "s7:80": "c15",
  "s7:81": "c15", "s7:82": "c15", "s7:83": "c15", "s7:84": "c16", "s7:85": "c15",
  // Seminar 8: prescribed remainders, gcd of polynomials, irreducibility
  "s8-o1": "c15", "s8-o2": "c16", "s8-o3": "c16", "s8-o4": "c16", "s8-o5": "c16",
  "s8:86": "c15", "s8:87": "c15", "s8:88": "c16", "s8:89": "c16", "s8:90": "c16", "s8:91": "c15",
  "s8:92": "c16", "s8:93": "c16", "s8:94": "c16", "s8:95": "c16",
  // Tutoring 2: solved test models
  "t2-o1": "c11", "t2-o2": "c3", "t2-o3": "c4", "t2-o4": "c8", "t2-o5": "c8", "t2-o6": "c8", "t2-o7": "c8",
  "t2-o8": "c13", "t2-o9": "c13", "t2-o10": "c13", "t2-o11": "c13", "t2-o12": "c4",
  "t2:96": "c11", "t2:97": "c3", "t2:98": "c4", "t2:99": "c8", "t2:100": "c8", "t2:101": "c13", "t2:102": "c13", "t2:103": "c4",
  // Seminar 9: X^n - 1 over Q, R, C; irreducible polynomials in Z2[X]
  "s9-o1": "c16", "s9-o2": "c16", "s9-o3": "c16", "s9-o4": "c16", "s9-o5": "c16", "s9-o6": "c16", "s9-o7": "c16",
  "s9-1": "c16", "s9-2": "c16", "s9-3": "c16", "s9-4": "c16",
  // Seminar 10: Test 1 solutions; units, idempotents, nilpotents
  "s10-o1": "c3", "s10-o2": "c8", "s10-o3": "c13", "s10-o4": "c14", "s10-o5": "c14", "s10-o6": "c14", "s10-o7": "c14",
  "s10-o8": "c14", "s10-o9": "c13", "s10-o10": "c13", "s10-o11": "c17", "s10-o12": "c17", "s10-o13": "c15",
  "s10-1": "c13", "s10-2": "c14",
  // Seminar 11: units of A[X], zero divisors of Zn, ideals, A[X]/(X - a)
  "s11-o1": "c15", "s11-o2": "c15", "s11-o3": "c17", "s11-o4": "c17", "s11-o5": "c15", "s11-o6": "c13", "s11-o7": "c13",
  "s11-o8": "c13", "s11-o9": "c19", "s11-o10": "c17", "s11-o11": "c17", "s11-o12": "c17", "s11-o13": "c19",
  "s11-o14": "c19", "s11-o15": "c19", "s11-1": "c15", "s11-2": "c13"
});
