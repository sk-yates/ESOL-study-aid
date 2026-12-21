// +++ Overview +++

// This file contains the data structure for the ESOL Study-Aid webapp. 
// It defines the levels, classes, weeks, and practice resources available to users. 
// Each week includes sections for spelling, phonics, and grammar, along with associated practice resources separated by class.

// "Consts" below define the structure of the data for each ESOL level. 
// Each level contains classes, weeks, and holding for practice resource links.
// Check notes in const preEntry for details on the structure of the data.

// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++


// Unpublished levels are greyed out and cannot be selected.
// Pre-Entry - Unpublished----------------------------------------------------------
const preEntry = {
    id: "pe", //used in the URL to identify the level
    name: "Pre-Entry", //displayed on the level selection page
    published: false, //if published: false, the level is greyed out on the level page and cannot be selected.

    classes: // Contains the classes for the Pre-Entry level. Each class has an id and a name. 
        [
            {
                id: "pe-a", //used in the URL to identify the class
                name: "Pre-Entry A", //displayed on the class selection page
            },

            { id: "pe-b", name: "Pre-Entry B" },
            { id: "pe-c", name: "Pre-Entry C" },
            { id: "pe-d", name: "Pre-Entry D" },
        ],

    // Third-level: an array of terms. 
    // level.html will loop over this array to create the term selection page.
    terms: [],
};

// Published levels are available for selection on the level selection page. 
// Entry 1 - Published------------------------------------------------------------
const entry1 = {
    id: "e-1", //used in the URL to identify the level
    name: "Entry 1", //displayed on the level selection page
    published: true, //if published: false, the level is greyed out on the level page and cannot be selected.

    classes: [
        { id: "e1-a", name: "Entry 1 A" },
        { id: "e1-b", name: "Entry 1 B" },
        { id: "e1-c", name: "Entry 1 C" },
        { id: "e1-d", name: "Entry 1 D" },
    ],

    terms: [

        { // Term 1 - Entry 1 - Published
            id: "e1term1",
            name: "E1-Term 1",
            published: true,

            weeks: [

                {// Week 8 (Now Week 9) - Entry 1 - Published
                    id: "week8",
                    name: "Week 9",
                    published: true,
                    sections: {
                        spelling: {
                            id: "entry1-wk8-spelling-list",
                            title: "Spelling",
                            words: ['meat', 'rice', 'bread', 'chicken', 'fish',
                                'cheese', 'tea', 'coffee', 'eat', 'drink']
                        },
                        phonics: {
                            id: "entry1-wk8-phonics",
                            title: "Phonics",
                            rule: ["a igh ay"],
                            words: ['cat', 'light', 'play']
                        },
                        grammar: {
                            id: "entry1-wk8-grammar",
                            title: "Grammar",
                            points: [
                                { pattern: 'My name <strong>is</strong> Mohammed.' },
                                { pattern: 'I <strong>am</strong> 34 years old.' },
                                { pattern: 'I <strong>am</strong> from Egypt.' },
                                { pattern: 'I <strong>am</strong> married.' },
                            ]
                        }
                    },

                    practice: {
                        spelling: [
                            {
                                classId: "e1-a",
                                kahootUrl: "https://kahoot.it/challenge/007787817",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "https://kahoot.it/challenge/00875497",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "https://kahoot.it/challenge/00200358",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "https://kahoot.it/challenge/00909724",
                            }
                        ],
                        phonics: [
                            {
                                classId: "e1-a",
                                kahootUrl: "https://kahoot.it/challenge/009055964",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "https://kahoot.it/challenge/0093944853",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "https://kahoot.it/challenge/004177697",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "https://kahoot.it/challenge/008581879",
                            }
                        ],
                        grammar: [
                            {
                                classId: "e1-a",
                                kahootUrl: "https://kahoot.it/challenge/001218920",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "https://kahoot.it/challenge/0095011826",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "https://kahoot.it/challenge/008823369",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "https://kahoot.it/challenge/005870892",
                            }
                        ]
                    }
                },

                {//Week 9 (Now week 10) - Entry 1 - Published
                    id: "week9",
                    name: "Week 10",
                    published: true,
                    sections: {
                        spelling: {
                            id: "entry1-wk9-spelling-list",
                            title: "Spelling",
                            words: ['stomach', 'knee', 'foot', 'hand', 'headache', 'backache', 'a sore arm', 'sick', 'a sore throat', 'arm']
                        },
                        phonics: {
                            id: "entry1-wk9-phonics",
                            title: "Phonics",
                            rule: ["L R"],
                            words: ['plus', 'slip', 'clock', 'brush', 'dress', 'green']
                        },
                        grammar: {
                            id: "entry1-wk9-grammar",
                            title: "Grammar",
                            points: [
                                { pattern: 'She <strong>has</strong> got blue eye.' },
                                { pattern: 'I <strong>have</strong> got 2 children.' },
                                { pattern: 'They <strong>have</strong> got a dog.' },
                            ]
                        }
                    },
                    practice: {
                        spelling: [
                            {
                                classId: "e1-a",
                                kahootUrl: "https://kahoot.it/challenge/008426162",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "https://kahoot.it/challenge/0071075317",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "https://kahoot.it/challenge/006247895",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "https://kahoot.it/challenge/0069673962",
                            }
                        ],
                        phonics: [
                            {
                                classId: "e1-a",
                                kahootUrl: "https://kahoot.it/challenge/005602436",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "https://kahoot.it/challenge/008572374",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "https://kahoot.it/challenge/004639852",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "https://kahoot.it/challenge/0032375605",
                            }
                        ],
                        grammar: [
                            {
                                classId: "e1-a",
                                kahootUrl: "https://kahoot.it/challenge/001855148",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "https://kahoot.it/challenge/004032849",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "https://kahoot.it/challenge/004728209",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "https://kahoot.it/challenge/0051786809",
                            }
                        ]
                    }
                },

                {//Week 10 (Now Week 11) - Entry 1 - Published (No Phonics)
                    id: "week10",
                    name: "Week 11",
                    published: true,
                    sections: {
                        spelling: {
                            id: "entry1-wk10-spelling-list",
                            title: "Spelling",
                            words: ['chemist', 'pharmacy', 'tablets', 'cream',
                                'capsules', 'medicine', 'hospital', 'plaster', 'cough', 'rash']
                        },
                        // phonics: {
                        //     id: "entry1-wk10-phonics",
                        //     title: "Phonics",
                        //     rule: "rule2",
                        //     words: ['word4', 'word5', 'word6']
                        // },
                        grammar: {
                            id: "entry1-wk10-grammar",
                            title: "Grammar",
                            points: [
                                { pattern: 'She <strong>has got</strong> a cold.' },
                                { pattern: "They<strong>'ve got</strong> the flu." },
                                { pattern: 'I <strong>have got</strong> a headache.' },
                            ]
                        }
                    },
                    practice: {
                        spelling: [
                            {
                                classId: "e1-a",
                                kahootUrl: "https://kahoot.it/challenge/006727120",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "https://kahoot.it/challenge/004091403",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "https://kahoot.it/challenge/009421391",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "https://kahoot.it/challenge/0059696051",
                            }
                        ],
                        phonics: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ],
                        grammar: [
                            {
                                classId: "e1-a",
                                kahootUrl: "https://kahoot.it/challenge/004108993",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "https://kahoot.it/challenge/0071880943",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "https://kahoot.it/challenge/0089204709",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "https://kahoot.it/challenge/0049840786",
                            }
                        ]
                    }
                },

                {//Week 11 (Now Week 12) - Entry 1 - Published (No Phonics)
                    id: "week11",
                    name: "Week 12",
                    published: true,
                    sections: {
                        spelling: {
                            id: "entry1-wk11-spelling-list",
                            title: "Spelling",
                            words: ['autumn', 'summer', 'spring', 'winter', 'cold', 'sunny', 'windy', 'cloudy', 'hot', 'snowing']
                        },
                        // phonics: {
                        //     id: "entry1-wk11-phonics",
                        //     title: "Phonics",
                        //     rule: "rule2",
                        //     words: ['word4', 'word5', 'word6']
                        // },
                        grammar: {
                            id: "entry1-wk11-grammar",
                            title: "Grammar",
                            points: [
                                { pattern: 'What <strong>is</strong> the weather <strong>like</strong>?' },
                                { pattern: 'It <strong>is</strong> sunny.' },
                                { pattern: "It<strong>'s</strong> rainy." },
                            ]
                        }
                    },
                    practice: {
                        spelling: [
                            {
                                classId: "e1-a",
                                kahootUrl: "https://kahoot.it/challenge/002543854",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "https://kahoot.it/challenge/003570122",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "https://kahoot.it/challenge/006218847",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "https://kahoot.it/challenge/002208946",
                            }
                        ],
                        phonics: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ],
                        grammar: [
                            {
                                classId: "e1-a",
                                kahootUrl: "https://kahoot.it/challenge/00344916",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "https://kahoot.it/challenge/008914622",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "https://kahoot.it/challenge/006414329",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "https://kahoot.it/challenge/003772339",
                            }
                        ]
                    }
                },

                {//Week 12 (Now Week 13) - Entry 1 - Unpublished
                    id: "week12",
                    name: "Week 13",
                    published: false,
                    sections: {
                        spelling: {
                            id: "entry1-wk12-spelling-list",
                            title: "Spelling",
                            words: ['word1', 'word2', 'word3']
                        },
                        phonics: {
                            id: "entry1-wk12-phonics",
                            title: "Phonics",
                            rule: "rule2",
                            words: ['word4', 'word5', 'word6']
                        },
                        grammar: {
                            id: "entry1-wk12-grammar",
                            title: "Grammar",
                            points: [
                                { pattern: 'Pattern 1' },
                                { pattern: 'Pattern 2' },
                                { pattern: 'Pattern 3' },
                            ]
                        }
                    },
                    practice: {
                        spelling: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ],
                        phonics: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ],
                        grammar: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ]
                    }
                },

            ],
        },

        { // Term 2 - Entry 1 - Unpublished
            id: "e1term2",
            name: "E1-Term 2",
            published: false,

            weeks: [

                {//Week 1 - Entry 1 - Unpublished
                    id: "week1",
                    name: "Week 1",
                    published: false,
                    sections: {
                        spelling: {
                            id: "entry1-wk1-spelling-list",
                            title: "Spelling",
                            words: ['word1', 'word2', 'word3']
                        },
                        phonics: {
                            id: "entry1-wk1-phonics",
                            title: "Phonics",
                            rule: "rule2",
                            words: ['word4', 'word5', 'word6']
                        },
                        grammar: {
                            id: "entry1-wk1-grammar",
                            title: "Grammar",
                            points: [
                                { pattern: 'Pattern 1' },
                                { pattern: 'Pattern 2' },
                                { pattern: 'Pattern 3' },
                            ]
                        }
                    },
                    practice: {
                        spelling: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ],
                        phonics: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ],
                        grammar: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ]
                    }
                },

                {//Week 2 - Entry 1 - Unpublished
                    id: "week2",
                    name: "Week 2",
                    published: false,
                    sections: {
                        spelling: {
                            id: "entry1-wk2-spelling-list",
                            title: "Spelling",
                            words: ['word1', 'word2', 'word3']
                        },
                        phonics: {
                            id: "entry1-wk2-phonics",
                            title: "Phonics",
                            rule: "rule2",
                            words: ['word4', 'word5', 'word6']
                        },
                        grammar: {
                            id: "entry1-wk2-grammar",
                            title: "Grammar",
                            points: [
                                { pattern: 'Pattern 1' },
                                { pattern: 'Pattern 2' },
                                { pattern: 'Pattern 3' },
                            ]
                        }
                    },
                    practice: {
                        spelling: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ],
                        phonics: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ],
                        grammar: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ]
                    }
                },

                {//Week 3 - Entry 1 - Unpublished
                    id: "week3",
                    name: "Week 3",
                    published: false,
                    sections: {
                        spelling: {
                            id: "entry1-wk3-spelling-list",
                            title: "Spelling",
                            words: ['word1', 'word2', 'word3']
                        },
                        phonics: {
                            id: "entry1-wk3-phonics",
                            title: "Phonics",
                            rule: "rule2",
                            words: ['word4', 'word5', 'word6']
                        },
                        grammar: {
                            id: "entry1-wk3-grammar",
                            title: "Grammar",
                            points: [
                                { pattern: 'Pattern 1' },
                                { pattern: 'Pattern 2' },
                                { pattern: 'Pattern 3' },
                            ]
                        }
                    },
                    practice: {
                        spelling: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ],
                        phonics: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ],
                        grammar: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ]
                    }
                },

                {//Week 4 - Entry 1 - Unpublished
                    id: "week4",
                    name: "Week 4",
                    published: false,
                    sections: {
                        spelling: {
                            id: "entry1-wk4-spelling-list",
                            title: "Spelling",
                            words: ['word1', 'word2', 'word3']
                        },
                        phonics: {
                            id: "entry1-wk4-phonics",
                            title: "Phonics",
                            rule: "rule2",
                            words: ['word4', 'word5', 'word6']
                        },
                        grammar: {
                            id: "entry1-wk4-grammar",
                            title: "Grammar",
                            points: [
                                { pattern: 'Pattern 1' },
                                { pattern: 'Pattern 2' },
                                { pattern: 'Pattern 3' },
                            ]
                        }
                    },
                    practice: {
                        spelling: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ],
                        phonics: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ],
                        grammar: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ]
                    }
                },

                {//Week 5 - Entry 1 - Unpublished
                    id: "week5",
                    name: "Week 5",
                    published: false,
                    sections: {
                        spelling: {
                            id: "entry1-wk5-spelling-list",
                            title: "Spelling",
                            words: ['word1', 'word2', 'word3']
                        },
                        phonics: {
                            id: "entry1-wk5-phonics",
                            title: "Phonics",
                            rule: "rule2",
                            words: ['word4', 'word5', 'word6']
                        },
                        grammar: {
                            id: "entry1-wk5-grammar",
                            title: "Grammar",
                            points: [
                                { pattern: 'Pattern 1' },
                                { pattern: 'Pattern 2' },
                                { pattern: 'Pattern 3' },
                            ]
                        }
                    },
                    practice: {
                        spelling: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ],
                        phonics: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ],
                        grammar: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ]
                    }
                },

                {//Week 6 - Entry 1 - Unpublished
                    id: "week6",
                    name: "Week 6",
                    published: false,
                    sections: {
                        spelling: {
                            id: "entry1-wk6-spelling-list",
                            title: "Spelling",
                            words: ['word1', 'word2', 'word3']
                        },
                        phonics: {
                            id: "entry1-wk6-phonics",
                            title: "Phonics",
                            rule: "rule2",
                            words: ['word4', 'word5', 'word6']
                        },
                        grammar: {
                            id: "entry1-wk6-grammar",
                            title: "Grammar",
                            points: [
                                { pattern: 'Pattern 1' },
                                { pattern: 'Pattern 2' },
                                { pattern: 'Pattern 3' },
                            ]
                        }
                    },
                    practice: {
                        spelling: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ],
                        phonics: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ],
                        grammar: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ]
                    }
                },

                {//Week 7 - Entry 1 - Unpublished
                    id: "week7",
                    name: "Week 7",
                    published: false,
                    sections: {
                        spelling: {
                            id: "entry1-wk7-spelling-list",
                            title: "Spelling",
                            words: ['word1', 'word2', 'word3']
                        },
                        phonics: {
                            id: "entry1-wk7-phonics",
                            title: "Phonics",
                            rule: "rule2",
                            words: ['word4', 'word5', 'word6']
                        },
                        grammar: {
                            id: "entry1-wk7-grammar",
                            title: "Grammar",
                            points: [
                                { pattern: 'Pattern 1' },
                                { pattern: 'Pattern 2' },
                                { pattern: 'Pattern 3' },
                            ]
                        }
                    },
                    practice: {
                        spelling: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ],
                        phonics: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ],
                        grammar: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ]
                    }
                },

                {//Week 8 - Entry 1 - Unpublished
                    id: "week8",
                    name: "Week 8",
                    published: false,
                    sections: {
                        spelling: {
                            id: "entry1-wk8-spelling-list",
                            title: "Spelling",
                            words: ['word1', 'word2', 'word3']
                        },
                        phonics: {
                            id: "entry1-wk8-phonics",
                            title: "Phonics",
                            rule: "rule2",
                            words: ['word4', 'word5', 'word6']
                        },
                        grammar: {
                            id: "entry1-wk8-grammar",
                            title: "Grammar",
                            points: [
                                { pattern: 'Pattern 1' },
                                { pattern: 'Pattern 2' },
                                { pattern: 'Pattern 3' },
                            ]
                        }
                    },
                    practice: {
                        spelling: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ],
                        phonics: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ],
                        grammar: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ]
                    }
                },

                {//Week 9 - Entry 1 - Unpublished
                    id: "week9",
                    name: "Week 9",
                    published: false,
                    sections: {
                        spelling: {
                            id: "entry1-wk9-spelling-list",
                            title: "Spelling",
                            words: ['word1', 'word2', 'word3']
                        },
                        phonics: {
                            id: "entry1-wk9-phonics",
                            title: "Phonics",
                            rule: "rule2",
                            words: ['word4', 'word5', 'word6']
                        },
                        grammar: {
                            id: "entry1-wk9-grammar",
                            title: "Grammar",
                            points: [
                                { pattern: 'Pattern 1' },
                                { pattern: 'Pattern 2' },
                                { pattern: 'Pattern 3' },
                            ]
                        }
                    },
                    practice: {
                        spelling: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ],
                        phonics: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ],
                        grammar: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ]
                    }
                },

                {//Week 10 - Entry 1 - Unpublished
                    id: "week10",
                    name: "Week 10",
                    published: false,
                    sections: {
                        spelling: {
                            id: "entry1-wk10-spelling-list",
                            title: "Spelling",
                            words: ['word1', 'word2', 'word3']
                        },
                        phonics: {
                            id: "entry1-wk10-phonics",
                            title: "Phonics",
                            rule: "rule2",
                            words: ['word4', 'word5', 'word6']
                        },
                        grammar: {
                            id: "entry1-wk10-grammar",
                            title: "Grammar",
                            points: [
                                { pattern: 'Pattern 1' },
                                { pattern: 'Pattern 2' },
                                { pattern: 'Pattern 3' },
                            ]
                        }
                    },
                    practice: {
                        spelling: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ],
                        phonics: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ],
                        grammar: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ]
                    }
                },

            ],
        },

        { // Term 3 - Entry 1 - Unpublished
            id: "e1term3",
            name: "E1-Term 3",
            published: false,

            weeks: [

                {//Week 1 - Entry 1 - Unpublished
                    id: "week1",
                    name: "Week 1",
                    published: false,
                    sections: {
                        spelling: {
                            id: "entry1-wk1-spelling-list",
                            title: "Spelling",
                            words: ['word1', 'word2', 'word3']
                        },
                        phonics: {
                            id: "entry1-wk1-phonics",
                            title: "Phonics",
                            rule: "rule2",
                            words: ['word4', 'word5', 'word6']
                        },
                        grammar: {
                            id: "entry1-wk1-grammar",
                            title: "Grammar",
                            points: [
                                { pattern: 'Pattern 1' },
                                { pattern: 'Pattern 2' },
                                { pattern: 'Pattern 3' },
                            ]
                        }
                    },
                    practice: {
                        spelling: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ],
                        phonics: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ],
                        grammar: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ]
                    }
                },

                {//Week 2 - Entry 1 - Unpublished
                    id: "week2",
                    name: "Week 2",
                    published: false,
                    sections: {
                        spelling: {
                            id: "entry1-wk2-spelling-list",
                            title: "Spelling",
                            words: ['word1', 'word2', 'word3']
                        },
                        phonics: {
                            id: "entry1-wk2-phonics",
                            title: "Phonics",
                            rule: "rule2",
                            words: ['word4', 'word5', 'word6']
                        },
                        grammar: {
                            id: "entry1-wk2-grammar",
                            title: "Grammar",
                            points: [
                                { pattern: 'Pattern 1' },
                                { pattern: 'Pattern 2' },
                                { pattern: 'Pattern 3' },
                            ]
                        }
                    },
                    practice: {
                        spelling: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ],
                        phonics: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ],
                        grammar: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ]
                    }
                },

                {//Week 3 - Entry 1 - Unpublished
                    id: "week3",
                    name: "Week 3",
                    published: false,
                    sections: {
                        spelling: {
                            id: "entry1-wk3-spelling-list",
                            title: "Spelling",
                            words: ['word1', 'word2', 'word3']
                        },
                        phonics: {
                            id: "entry1-wk3-phonics",
                            title: "Phonics",
                            rule: "rule2",
                            words: ['word4', 'word5', 'word6']
                        },
                        grammar: {
                            id: "entry1-wk3-grammar",
                            title: "Grammar",
                            points: [
                                { pattern: 'Pattern 1' },
                                { pattern: 'Pattern 2' },
                                { pattern: 'Pattern 3' },
                            ]
                        }
                    },
                    practice: {
                        spelling: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ],
                        phonics: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ],
                        grammar: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ]
                    }
                },

                {//Week 4 - Entry 1 - Unpublished
                    id: "week4",
                    name: "Week 4",
                    published: false,
                    sections: {
                        spelling: {
                            id: "entry1-wk4-spelling-list",
                            title: "Spelling",
                            words: ['word1', 'word2', 'word3']
                        },
                        phonics: {
                            id: "entry1-wk4-phonics",
                            title: "Phonics",
                            rule: "rule2",
                            words: ['word4', 'word5', 'word6']
                        },
                        grammar: {
                            id: "entry1-wk4-grammar",
                            title: "Grammar",
                            points: [
                                { pattern: 'Pattern 1' },
                                { pattern: 'Pattern 2' },
                                { pattern: 'Pattern 3' },
                            ]
                        }
                    },
                    practice: {
                        spelling: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ],
                        phonics: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ],
                        grammar: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ]
                    }
                },

                {//Week 5 - Entry 1 - Unpublished
                    id: "week5",
                    name: "Week 5",
                    published: false,
                    sections: {
                        spelling: {
                            id: "entry1-wk5-spelling-list",
                            title: "Spelling",
                            words: ['word1', 'word2', 'word3']
                        },
                        phonics: {
                            id: "entry1-wk5-phonics",
                            title: "Phonics",
                            rule: "rule2",
                            words: ['word4', 'word5', 'word6']
                        },
                        grammar: {
                            id: "entry1-wk5-grammar",
                            title: "Grammar",
                            points: [
                                { pattern: 'Pattern 1' },
                                { pattern: 'Pattern 2' },
                                { pattern: 'Pattern 3' },
                            ]
                        }
                    },
                    practice: {
                        spelling: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ],
                        phonics: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ],
                        grammar: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ]
                    }
                },

                {//Week 6 - Entry 1 - Unpublished
                    id: "week6",
                    name: "Week 6",
                    published: false,
                    sections: {
                        spelling: {
                            id: "entry1-wk6-spelling-list",
                            title: "Spelling",
                            words: ['word1', 'word2', 'word3']
                        },
                        phonics: {
                            id: "entry1-wk6-phonics",
                            title: "Phonics",
                            rule: "rule2",
                            words: ['word4', 'word5', 'word6']
                        },
                        grammar: {
                            id: "entry1-wk6-grammar",
                            title: "Grammar",
                            points: [
                                { pattern: 'Pattern 1' },
                                { pattern: 'Pattern 2' },
                                { pattern: 'Pattern 3' },
                            ]
                        }
                    },
                    practice: {
                        spelling: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ],
                        phonics: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ],
                        grammar: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ]
                    }
                },

                {//Week 7 - Entry 1 - Unpublished
                    id: "week7",
                    name: "Week 7",
                    published: false,
                    sections: {
                        spelling: {
                            id: "entry1-wk7-spelling-list",
                            title: "Spelling",
                            words: ['word1', 'word2', 'word3']
                        },
                        phonics: {
                            id: "entry1-wk7-phonics",
                            title: "Phonics",
                            rule: "rule2",
                            words: ['word4', 'word5', 'word6']
                        },
                        grammar: {
                            id: "entry1-wk7-grammar",
                            title: "Grammar",
                            points: [
                                { pattern: 'Pattern 1' },
                                { pattern: 'Pattern 2' },
                                { pattern: 'Pattern 3' },
                            ]
                        }
                    },
                    practice: {
                        spelling: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ],
                        phonics: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ],
                        grammar: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ]
                    }
                },

                {//Week 8 - Entry 1 - Unpublished
                    id: "week8",
                    name: "Week 8",
                    published: false,
                    sections: {
                        spelling: {
                            id: "entry1-wk8-spelling-list",
                            title: "Spelling",
                            words: ['word1', 'word2', 'word3']
                        },
                        phonics: {
                            id: "entry1-wk8-phonics",
                            title: "Phonics",
                            rule: "rule2",
                            words: ['word4', 'word5', 'word6']
                        },
                        grammar: {
                            id: "entry1-wk8-grammar",
                            title: "Grammar",
                            points: [
                                { pattern: 'Pattern 1' },
                                { pattern: 'Pattern 2' },
                                { pattern: 'Pattern 3' },
                            ]
                        }
                    },
                    practice: {
                        spelling: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ],
                        phonics: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ],
                        grammar: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ]
                    }
                },

                {//Week 9 - Entry 1 - Unpublished
                    id: "week9",
                    name: "Week 9",
                    published: false,
                    sections: {
                        spelling: {
                            id: "entry1-wk9-spelling-list",
                            title: "Spelling",
                            words: ['word1', 'word2', 'word3']
                        },
                        phonics: {
                            id: "entry1-wk9-phonics",
                            title: "Phonics",
                            rule: "rule2",
                            words: ['word4', 'word5', 'word6']
                        },
                        grammar: {
                            id: "entry1-wk9-grammar",
                            title: "Grammar",
                            points: [
                                { pattern: 'Pattern 1' },
                                { pattern: 'Pattern 2' },
                                { pattern: 'Pattern 3' },
                            ]
                        }
                    },
                    practice: {
                        spelling: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ],
                        phonics: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ],
                        grammar: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ]
                    }
                },

                {//Week 10 - Entry 1 - Unpublished
                    id: "week10",
                    name: "Week 10",
                    published: false,
                    sections: {
                        spelling: {
                            id: "entry1-wk10-spelling-list",
                            title: "Spelling",
                            words: ['word1', 'word2', 'word3']
                        },
                        phonics: {
                            id: "entry1-wk10-phonics",
                            title: "Phonics",
                            rule: "rule2",
                            words: ['word4', 'word5', 'word6']
                        },
                        grammar: {
                            id: "entry1-wk10-grammar",
                            title: "Grammar",
                            points: [
                                { pattern: 'Pattern 1' },
                                { pattern: 'Pattern 2' },
                                { pattern: 'Pattern 3' },
                            ]
                        }
                    },
                    practice: {
                        spelling: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ],
                        phonics: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ],
                        grammar: [
                            {
                                classId: "e1-a",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-b",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-c",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            },
                            {
                                classId: "e1-d",
                                kahootUrl: "REPLACE_WITH_KAHOOT_URL",
                            }
                        ]
                    }
                },

            ],
        },

    ],
};

// Unpublished levels are greyed out and cannot be selected.
// Entry 2 - Unpublished------------------------------------------------------------
const entry2 = {
    id: "e-2", //used in the URL to identify the level
    name: "Entry 2", //displayed on the level selection page
    published: false, //if published: false, the level is greyed out on the level page and cannot be selected.

    classes: [],

    terms: [],

};

// Unpublished levels are greyed out and cannot be selected.
// Entry 3 - Unpublished------------------------------------------------------------
const entry3 = {
    id: "e-3", //used in the URL to identify the level
    name: "Entry 3", //displayed on the level selection page
    published: false, //if published: false, the level is greyed out on the level page and cannot be selected.

    classes: [],

    terms: [],

};

// Unpublished levels are greyed out and cannot be selected.
// Level 1 - Unpublished------------------------------------------------------------
const level1 = {
    id: "l-1", //used in the URL to identify the level
    name: "Level 1", //displayed on the level selection page
    published: false, //if published: false, the level is greyed out on the level page and cannot be selected.

    classes: [],

    terms: [],

};

// Unpublished levels are greyed out and cannot be selected.
// Level 2 - Unpublished------------------------------------------------------------
const level2 = {
    id: "l-2", //used in the URL to identify the level
    name: "Level 2", //displayed on the level selection page
    published: false, //if published: false, the level is greyed out on the level page and cannot be selected.

    classes: [],

    terms: [],

};


// ========================================================================================================

// Site data object containing all levels, classes, weeks, and practice resources.
window.SITE_DATA = {
    levels:
        [preEntry, entry1, entry2, entry3, level1, level2],
};