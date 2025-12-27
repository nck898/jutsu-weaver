import type { HandFeatures } from "./handFeatures";

export interface TrainedSeal {
    left: HandFeatures;
    right: HandFeatures;
    timestamp?: number;
}

export const PERMANENT_SEALS: Record<string, TrainedSeal> = {
    "Rat": {
        "left": {
            "fingers": {
                "thumb": { "isExtended": true, "curlAngle": 44.94587106599184 },
                "index": { "isExtended": false, "curlAngle": 136.54895269077255 },
                "middle": { "isExtended": false, "curlAngle": 151.52880587056566 },
                "ring": { "isExtended": false, "curlAngle": 135.5919082360399 },
                "pinky": { "isExtended": false, "curlAngle": 128.96125566768217 }
            },
            "thumb": { "isExtended": true, "isOnTop": false, "isOutside": false },
            "orientation": { "x": -0.05224648118019104, "y": -0.06427657604217529, "z": -0.027440742068485235, "general": "unknown" },
            "wrist": { "isFlexed": false },
            "distances": {
                "thumbToIndex": 0.04547901481508327,
                "thumbToPinky": 0.15590669164212817,
                "indexToMiddle": 0.039783087531334096,
                "middleToRing": 0.03894496004459628,
                "ringToPinky": 0.03655613653202662,
                "wristToIndexTip": 0.14763773373736816
            }
        },
        "right": {
            "fingers": {
                "thumb": { "isExtended": true, "curlAngle": 15.233286670718172 },
                "index": { "isExtended": true, "curlAngle": 3.328225287738718 },
                "middle": { "isExtended": false, "curlAngle": 73.41549839089885 },
                "ring": { "isExtended": false, "curlAngle": 90.27078060397685 },
                "pinky": { "isExtended": false, "curlAngle": 76.07426716700544 }
            },
            "thumb": { "isExtended": true, "isOnTop": true, "isOutside": true },
            "orientation": { "x": 0.00807151198387146, "y": -0.1539313793182373, "z": -0.00515019193695565, "general": "vertical" },
            "wrist": { "isFlexed": false },
            "distances": {
                "thumbToIndex": 0.14367553318549975,
                "thumbToPinky": 0.04877087291072241,
                "indexToMiddle": 0.09237410733762975,
                "middleToRing": 0.04021795831541528,
                "ringToPinky": 0.02966033200378021,
                "wristToIndexTip": 0.28430336029276454
            }
        },
        "timestamp": 1766707092337
    },
    "Ox": {
        "left": {
            "fingers": {
                "thumb": { "isExtended": true, "curlAngle": 6.299399239588496 },
                "index": { "isExtended": true, "curlAngle": 18.512035740868072 },
                "middle": { "isExtended": true, "curlAngle": 12.175509427749006 },
                "ring": { "isExtended": true, "curlAngle": 2.3115480505412904 },
                "pinky": { "isExtended": true, "curlAngle": 6.062541598215091 }
            },
            "thumb": { "isExtended": true, "isOnTop": false, "isOutside": false },
            "orientation": { "x": -0.10177826881408691, "y": -0.020055651664733887, "z": -0.003773237735828161, "general": "horizontal" },
            "wrist": { "isFlexed": false },
            "distances": {
                "thumbToIndex": 0.07711123933075859,
                "thumbToPinky": 0.11775936096798773,
                "indexToMiddle": 0.054470833443250544,
                "middleToRing": 0.061353998361749894,
                "ringToPinky": 0.04058892449524872,
                "wristToIndexTip": 0.20178945187416888
            }
        },
        "right": {
            "fingers": {
                "thumb": { "isExtended": true, "curlAngle": 1.4617373841780648 },
                "index": { "isExtended": true, "curlAngle": 4.488967305595963 },
                "middle": { "isExtended": true, "curlAngle": 18.340809382148507 },
                "ring": { "isExtended": true, "curlAngle": 43.299687451318164 },
                "pinky": { "isExtended": true, "curlAngle": 2.6474954969286273 }
            },
            "thumb": { "isExtended": true, "isOnTop": false, "isOutside": false },
            "orientation": { "x": -0.0020726025104522705, "y": -0.198777437210083, "z": -0.011638912365814491, "general": "vertical" },
            "wrist": { "isFlexed": false },
            "distances": {
                "thumbToIndex": 0.11656867081254486,
                "thumbToPinky": 0.11293722411857757,
                "indexToMiddle": 0.0606145638948383,
                "middleToRing": 0.07756307579121581,
                "ringToPinky": 0.08207911504891818,
                "wristToIndexTip": 0.3709009612669124
            }
        },
        "timestamp": 1766707131324
    },
    "Dragon": {
        "left": {
            "fingers": {
                "thumb": { "isExtended": true, "curlAngle": 15.034558248800948 },
                "index": { "isExtended": true, "curlAngle": 15.741087431683127 },
                "middle": { "isExtended": true, "curlAngle": 19.628236830956325 },
                "ring": { "isExtended": true, "curlAngle": 17.00673801920223 },
                "pinky": { "isExtended": true, "curlAngle": 6.6825107028599575 }
            },
            "thumb": { "isExtended": true, "isOnTop": true, "isOutside": true },
            "orientation": { "x": -0.07200813293457031, "y": 0.030186235904693604, "z": -0.06492441284873962, "general": "horizontal" },
            "wrist": { "isFlexed": false },
            "distances": {
                "thumbToIndex": 0.19465366585962038,
                "thumbToPinky": 0.4875013865106007,
                "indexToMiddle": 0.08972901825679525,
                "middleToRing": 0.09187931729949603,
                "ringToPinky": 0.12284100330333016,
                "wristToIndexTip": 0.2037266988279244
            }
        },
        "right": {
            "fingers": {
                "thumb": { "isExtended": true, "curlAngle": 25.923065336420564 },
                "index": { "isExtended": true, "curlAngle": 44.03841936987317 },
                "middle": { "isExtended": false, "curlAngle": 78.74750470898128 },
                "ring": { "isExtended": false, "curlAngle": 88.41941535876147 },
                "pinky": { "isExtended": true, "curlAngle": 10.319059897771552 }
            },
            "thumb": { "isExtended": true, "isOnTop": false, "isOutside": true },
            "orientation": { "x": 0.08153066039085388, "y": 0.01824420690536499, "z": -0.06581032139663989, "general": "horizontal" },
            "wrist": { "isFlexed": false },
            "distances": {
                "thumbToIndex": 0.1470770038238119,
                "thumbToPinky": 0.45587197964506415,
                "indexToMiddle": 0.08173274462090262,
                "middleToRing": 0.05015823937244023,
                "ringToPinky": 0.1851949658415181,
                "wristToIndexTip": 0.2020804160450358
            }
        },
        "timestamp": 1766707172291
    },
    "Hare": {
        "left": {
            "fingers": {
                "thumb": { "isExtended": true, "curlAngle": 13.915789967231092 },
                "index": { "isExtended": true, "curlAngle": 5.26330630951901 },
                "middle": { "isExtended": false, "curlAngle": 108.48618155841342 },
                "ring": { "isExtended": false, "curlAngle": 96.48598182296996 },
                "pinky": { "isExtended": false, "curlAngle": 83.49894605447949 }
            },
            "thumb": { "isExtended": true, "isOnTop": true, "isOutside": false },
            "orientation": { "x": -0.10503402352333069, "y": -0.04002290964126587, "z": -0.022133028085818296, "general": "horizontal" },
            "wrist": { "isFlexed": false },
            "distances": {
                "thumbToIndex": 0.23660225074123598,
                "thumbToPinky": 0.2927508277227264,
                "indexToMiddle": 0.10941386767690146,
                "middleToRing": 0.049201321071937615,
                "ringToPinky": 0.04356180328288974,
                "wristToIndexTip": 0.23610162508931679
            }
        },
        "right": {
            "fingers": {
                "thumb": { "isExtended": true, "curlAngle": 29.119330055981777 },
                "index": { "isExtended": false, "curlAngle": 94.22483668202527 },
                "middle": { "isExtended": false, "curlAngle": 118.5504813055777 },
                "ring": { "isExtended": false, "curlAngle": 146.56392194810087 },
                "pinky": { "isExtended": true, "curlAngle": 7.77376046385416 }
            },
            "thumb": { "isExtended": true, "isOnTop": false, "isOutside": false },
            "orientation": { "x": 0.08532845973968506, "y": -0.062165647745132446, "z": -0.02401617958290103, "general": "unknown" },
            "wrist": { "isFlexed": false },
            "distances": {
                "thumbToIndex": 0.025266430286269796,
                "thumbToPinky": 0.111523509533199,
                "indexToMiddle": 0.031258303463577275,
                "middleToRing": 0.0316845462841138,
                "ringToPinky": 0.10430327393908201,
                "wristToIndexTip": 0.11835096991950703
            }
        },
        "timestamp": 1766707224862
    }
};
