- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [AudioChannelSet](classjuce_1_1AudioChannelSet.html)

[Public Types](#pub-types) |
[Public Member Functions](#pub-methods) |
[Static Public Member Functions](#pub-static-methods) |
[List of all members](classjuce_1_1AudioChannelSet-members.html)

juce::AudioChannelSet Class Reference

## Detailed Description

Represents a set of audio channel types.

For example, you might have a set of left + right channels, which is a stereo channel set. It is a collection of values from the [AudioChannelSet::ChannelType](#a7011c4aff026f4b48d1a545aebc03ac1 "Represents different audio channel types.") enum, where each type may only occur once within the set.

The documentation below lists which [AudioChannelSet](classjuce_1_1AudioChannelSet.html "Represents a set of audio channel types.") corresponds to which native layouts used by AAX, VST2/VST3 and CoreAudio/AU. The layout tags in CoreAudio are particularly confusing. For example, the layout which is labeled as "7.1 SDDS" in Logic Pro, corresponds to CoreAudio/AU's kAudioChannelLayoutTag\_DTS\_7\_0 tag, whereas AAX's DTS 7.1 Layout corresponds to CoreAudio/AU's kAudioChannelLayoutTag\_MPEG\_7\_1\_A format, etc. Please do not use the CoreAudio tag as an indication to the actual layout of the speakers.

See also
:   Bus

---

The documentation for this class was generated from the following file:

- juce\_audio\_basics/buffers/[juce\_AudioChannelSet.h](juce__AudioChannelSet_8h.html)

Inheritance diagram for juce::AudioChannelSet:

&lt;p&gt;&lt;b&gt;This browser is not able to show SVG: try Firefox, Chrome, Safari, or Opera instead.&lt;/b&gt;&lt;/p&gt;

|  |  |
| --- | --- |
| Public Types | |
| enum | [ChannelType](#a7011c4aff026f4b48d1a545aebc03ac1) {     [unknown](#a7011c4aff026f4b48d1a545aebc03ac1a4cdb70380fe60035dcb5dfecbfd13129) = 0 , [left](#a7011c4aff026f4b48d1a545aebc03ac1af565f84e9fad668573011fce4b0519ed) = 1 , [right](#a7011c4aff026f4b48d1a545aebc03ac1a2fb12d1e6793f06d6a4d32a4d735469b) = 2 , [centre](#a7011c4aff026f4b48d1a545aebc03ac1a58795be39ed6378bb5215225691e44d3) = 3 ,     [LFE](#a7011c4aff026f4b48d1a545aebc03ac1afc1320704580de536742014b54958868) = 4 , [leftSurround](#a7011c4aff026f4b48d1a545aebc03ac1a3e53c0bf23358095f22234e10c39fd0a) = 5 , [rightSurround](#a7011c4aff026f4b48d1a545aebc03ac1a9c7b3d095521eee0267256f10c7ff80f) = 6 , [leftCentre](#a7011c4aff026f4b48d1a545aebc03ac1ad2be0cda22c04be65efc5d09a78edc10) = 7 ,     [rightCentre](#a7011c4aff026f4b48d1a545aebc03ac1ad28260fee0eb8972c4c3e8d4028efe72) = 8 , [centreSurround](#a7011c4aff026f4b48d1a545aebc03ac1a41d3fb780ffa8734f3d3a94fcf446f3f) = 9 , [surround](#a7011c4aff026f4b48d1a545aebc03ac1a47577fa47dc9f81d132590aa032dac07) = centreSurround , [leftSurroundSide](#a7011c4aff026f4b48d1a545aebc03ac1add8f53c4c88f34a32e5da61bb225cfe9) = 10 ,     [rightSurroundSide](#a7011c4aff026f4b48d1a545aebc03ac1a802dce39f806fa6c00e9af1b6caa5715) = 11 , [topMiddle](#a7011c4aff026f4b48d1a545aebc03ac1ac1bc835b3e906537947e9c073a35c654) = 12 , [topFrontLeft](#a7011c4aff026f4b48d1a545aebc03ac1a27a19e617188aa2eee4c180dd7bcdd1e) = 13 , [topFrontCentre](#a7011c4aff026f4b48d1a545aebc03ac1ac8c47bf13f878ab1eb69f2022462db52) = 14 ,     [topFrontRight](#a7011c4aff026f4b48d1a545aebc03ac1a094179939001581c10afda20d72682b2) = 15 , [topRearLeft](#a7011c4aff026f4b48d1a545aebc03ac1a40a0452834ec442c115b39b46774e81d) = 16 , [topRearCentre](#a7011c4aff026f4b48d1a545aebc03ac1ab2651bc4436b727a7798baa54f6eee8f) = 17 , [topRearRight](#a7011c4aff026f4b48d1a545aebc03ac1acbeadc266e786a202f9bb6cbdc3486c4) = 18 ,     [LFE2](#a7011c4aff026f4b48d1a545aebc03ac1ad004031a2482834842befd82c5a618ca) = 19 , [leftSurroundRear](#a7011c4aff026f4b48d1a545aebc03ac1aedac5268ec4cc5afd6de6001c34e9add) = 20 , [rightSurroundRear](#a7011c4aff026f4b48d1a545aebc03ac1a7f000b9179e16f91e8da9a034da4cfde) = 21 , [wideLeft](#a7011c4aff026f4b48d1a545aebc03ac1a8d0ac693ac2d2220715544ebebcb8927) = 22 ,     [wideRight](#a7011c4aff026f4b48d1a545aebc03ac1a038b4418cbb88a93af1e8d79c53c81b9) = 23 , [topSideLeft](#a7011c4aff026f4b48d1a545aebc03ac1a441626eec448dd910a8b1e654702a571) = 28 , [topSideRight](#a7011c4aff026f4b48d1a545aebc03ac1a6fbeae27f914556d497ac2d8ebbdc320) = 29 , [ambisonicACN0](#a7011c4aff026f4b48d1a545aebc03ac1aaa0c2f50c5da6d82ee423b649fcc25f8) = 24 ,     [ambisonicACN1](#a7011c4aff026f4b48d1a545aebc03ac1a743d337881a36319ac3f75a1acf291a6) = 25 , [ambisonicACN2](#a7011c4aff026f4b48d1a545aebc03ac1a0dcf0701d1c8fc12e4e2650a085ce14e) = 26 , [ambisonicACN3](#a7011c4aff026f4b48d1a545aebc03ac1a8442bfdc68c5dbf4e1a6693ff9b61896) = 27 , [ambisonicACN4](#a7011c4aff026f4b48d1a545aebc03ac1a3d613896b9115c406362f3d2ad903905) = 30 ,     [ambisonicACN5](#a7011c4aff026f4b48d1a545aebc03ac1ad8ec2c050014b13037a19b817d537e0a) = 31 , [ambisonicACN6](#a7011c4aff026f4b48d1a545aebc03ac1a88c9b530389282b2d9be0b764096df49) = 32 , [ambisonicACN7](#a7011c4aff026f4b48d1a545aebc03ac1ae12e7e6f5416244f772df11d2d9ac574) = 33 , [ambisonicACN8](#a7011c4aff026f4b48d1a545aebc03ac1a3b1b8570f09a785945b4176aeab22490) = 34 ,     [ambisonicACN9](#a7011c4aff026f4b48d1a545aebc03ac1af92dfc341ba516c1c273f08105ad2c39) = 35 , [ambisonicACN10](#a7011c4aff026f4b48d1a545aebc03ac1ab178c352da98930b063c99d708973a18) = 36 , [ambisonicACN11](#a7011c4aff026f4b48d1a545aebc03ac1adceb4527ffc9acac54e0236ae070648d) = 37 , [ambisonicACN12](#a7011c4aff026f4b48d1a545aebc03ac1a67c8033340c8ca3ae01ac0046e6ab41b) = 38 ,     [ambisonicACN13](#a7011c4aff026f4b48d1a545aebc03ac1a33db557654a76aba9b2aa8aca1ced558) = 39 , [ambisonicACN14](#a7011c4aff026f4b48d1a545aebc03ac1ab47c04f9b72311af40d3fdd558a50bc8) = 40 , [ambisonicACN15](#a7011c4aff026f4b48d1a545aebc03ac1a4176bda107dc8f200809bab8fa254d08) = 41 , [ambisonicACN16](#a7011c4aff026f4b48d1a545aebc03ac1a9f28f74be1086dea1ce7bac50bbe99b7) = 42 ,     [ambisonicACN17](#a7011c4aff026f4b48d1a545aebc03ac1a98f3ff6ef5d2ffa9f91a23eb9252d1d2) = 43 , [ambisonicACN18](#a7011c4aff026f4b48d1a545aebc03ac1a55f287cd73859976d53eed8e7c6d1147) = 44 , [ambisonicACN19](#a7011c4aff026f4b48d1a545aebc03ac1a546fcf8b7bd231f2a29c64c05dcade62) = 45 , [ambisonicACN20](#a7011c4aff026f4b48d1a545aebc03ac1a9f013aee6292d5f0fc5e359a89157192) = 46 ,     [ambisonicACN21](#a7011c4aff026f4b48d1a545aebc03ac1a61d437d1e00e823c9c4ec634f023529e) = 47 , [ambisonicACN22](#a7011c4aff026f4b48d1a545aebc03ac1a66e0f13153fe2a19bbf53d4a9bf0edeb) = 48 , [ambisonicACN23](#a7011c4aff026f4b48d1a545aebc03ac1adb782069aab02389c50202c2c26f42fa) = 49 , [ambisonicACN24](#a7011c4aff026f4b48d1a545aebc03ac1a6cecbc91538f001eb521c63e17e74b69) = 50 ,     [ambisonicACN25](#a7011c4aff026f4b48d1a545aebc03ac1a2ad0f99bb2350c2ea7285991d8ca22cc) = 51 , [ambisonicACN26](#a7011c4aff026f4b48d1a545aebc03ac1a65d5ce2ef9bafb1bcb20953bc7736304) = 52 , [ambisonicACN27](#a7011c4aff026f4b48d1a545aebc03ac1a56c747036d950915e7f382bb7d3ab21f) = 53 , [ambisonicACN28](#a7011c4aff026f4b48d1a545aebc03ac1a2c00bfb971473ad824bac775c111b041) = 54 ,     [ambisonicACN29](#a7011c4aff026f4b48d1a545aebc03ac1a829215967b72c2efb7934600926a5d49) = 55 , [ambisonicACN30](#a7011c4aff026f4b48d1a545aebc03ac1a4616ca8e87c9d3b177c1de790ac139e5) = 56 , [ambisonicACN31](#a7011c4aff026f4b48d1a545aebc03ac1a8651852cccffcb423fbe4c3701f2528f) = 57 , [ambisonicACN32](#a7011c4aff026f4b48d1a545aebc03ac1a779144d23b431ec1e481bead7a57688f) = 58 ,     [ambisonicACN33](#a7011c4aff026f4b48d1a545aebc03ac1ae5f9ff7bdd44b211f580a9d7b2f64ac7) = 59 , [ambisonicACN34](#a7011c4aff026f4b48d1a545aebc03ac1aca30593207b6879491020ee293f7cfec) = 60 , [ambisonicACN35](#a7011c4aff026f4b48d1a545aebc03ac1a99be96136cef0b993aa9275013527460) = 61 , [ambisonicW](#a7011c4aff026f4b48d1a545aebc03ac1a31d32560e1f3e014012ce88c83c5bb5c) = ambisonicACN0 ,     [ambisonicX](#a7011c4aff026f4b48d1a545aebc03ac1add8b5186a80b516e710b2e79c0493080) = ambisonicACN3 , [ambisonicY](#a7011c4aff026f4b48d1a545aebc03ac1a9f4cf281f0933f6e7d532702565982d2) = ambisonicACN1 , [ambisonicZ](#a7011c4aff026f4b48d1a545aebc03ac1a89592b28162fe6f0cdc19d2187d962c1) = ambisonicACN2 , [bottomFrontLeft](#a7011c4aff026f4b48d1a545aebc03ac1ae94ed33ec59bee6bd2dd750744a472ae) = 62 ,     [bottomFrontCentre](#a7011c4aff026f4b48d1a545aebc03ac1aaca9cd526e1748293cc0b3124d665453) = 63 , [bottomFrontRight](#a7011c4aff026f4b48d1a545aebc03ac1a87bf66a1993bf61c477f0a119f3d479d) = 64 , [proximityLeft](#a7011c4aff026f4b48d1a545aebc03ac1a99b8af769163b0b7c1c11ad99423bf15) = 65 , [proximityRight](#a7011c4aff026f4b48d1a545aebc03ac1a510cf6bb0720c217277779fd5e795bd9) = 66 ,     [bottomSideLeft](#a7011c4aff026f4b48d1a545aebc03ac1adfc4be5102d831caa044cdc39e039cf2) = 67 , [bottomSideRight](#a7011c4aff026f4b48d1a545aebc03ac1ad642fc477e4c3455ffb66c278fb14003) = 68 , [bottomRearLeft](#a7011c4aff026f4b48d1a545aebc03ac1a67d9d77bdde85918c45b98d9efc19b61) = 69 , [bottomRearCentre](#a7011c4aff026f4b48d1a545aebc03ac1a560fd19db960c6ed91eca047d897a977) = 70 ,     [bottomRearRight](#a7011c4aff026f4b48d1a545aebc03ac1a631ebb3d159a4a0601e0bca31cf4fc98) = 71 , [ambisonicACN36](#a7011c4aff026f4b48d1a545aebc03ac1a702b4e16a84acc84798b604b17bb8236) = 72 , [ambisonicACN37](#a7011c4aff026f4b48d1a545aebc03ac1a9a0812f1379591b4e91361d4f754f475) = 73 , [ambisonicACN38](#a7011c4aff026f4b48d1a545aebc03ac1a417f06fb483aaf1cae954897ff26d0f0) = 74 ,     [ambisonicACN39](#a7011c4aff026f4b48d1a545aebc03ac1ad84b0b2cd5c147544dedcde092561097) = 75 , [ambisonicACN40](#a7011c4aff026f4b48d1a545aebc03ac1a603dcf6f2b44a9836f0702b84d6ddd47) = 76 , [ambisonicACN41](#a7011c4aff026f4b48d1a545aebc03ac1a7e1a49f10fbe1f2f8ac47d3e578bc32f) = 77 , [ambisonicACN42](#a7011c4aff026f4b48d1a545aebc03ac1aebce9e79557858a41eb4cf9577080d64) = 78 ,     [ambisonicACN43](#a7011c4aff026f4b48d1a545aebc03ac1a98840e9051b42e33b62355fb3e9c4f13) = 79 , [ambisonicACN44](#a7011c4aff026f4b48d1a545aebc03ac1aa1ec6f6835f589ec28b20d85b279e9bf) = 80 , [ambisonicACN45](#a7011c4aff026f4b48d1a545aebc03ac1a8a4263cd5c6ffdc03479b7a6b4a25891) = 81 , [ambisonicACN46](#a7011c4aff026f4b48d1a545aebc03ac1a583a342c8de6906c3d0d73ae5a50ef3b) = 82 ,     [ambisonicACN47](#a7011c4aff026f4b48d1a545aebc03ac1ae894721479b114bd9ab3f97dee7466f5) = 83 , [ambisonicACN48](#a7011c4aff026f4b48d1a545aebc03ac1a2b74eff85f84c167e4f140a0f663141a) = 84 , [ambisonicACN49](#a7011c4aff026f4b48d1a545aebc03ac1a599ec7a4fe199a9164cdae38673cc98b) = 85 , [ambisonicACN50](#a7011c4aff026f4b48d1a545aebc03ac1a50434a989ba368d4b18f4d08c03f3e82) = 86 ,     [ambisonicACN51](#a7011c4aff026f4b48d1a545aebc03ac1a5e1e1d87e48aebf24d79253ba44d51eb) = 87 , [ambisonicACN52](#a7011c4aff026f4b48d1a545aebc03ac1a7d6935be6d11ebb1a6bf54d573b50364) = 88 , [ambisonicACN53](#a7011c4aff026f4b48d1a545aebc03ac1a5b19e8224237b9b02e217aa2b2c9eff8) = 89 , [ambisonicACN54](#a7011c4aff026f4b48d1a545aebc03ac1a030561f5abab9f1eae95ec3ece6edcf6) = 90 ,     [ambisonicACN55](#a7011c4aff026f4b48d1a545aebc03ac1aa95bc88428a0690484e6f088443122b5) = 91 , [ambisonicACN56](#a7011c4aff026f4b48d1a545aebc03ac1adfb38d52fd46446b15a99a4885f9761e) = 92 , [ambisonicACN57](#a7011c4aff026f4b48d1a545aebc03ac1a586caaf6977d2540657feff29a149d6e) = 93 , [ambisonicACN58](#a7011c4aff026f4b48d1a545aebc03ac1ad4c77c9b8b923b54816185df60f57014) = 94 ,     [ambisonicACN59](#a7011c4aff026f4b48d1a545aebc03ac1a2c713fca5ba031841306d2694803f7fd) = 95 , [ambisonicACN60](#a7011c4aff026f4b48d1a545aebc03ac1abb6cb0b1d4cfb743650a3f0fe2a18bf7) = 96 , [ambisonicACN61](#a7011c4aff026f4b48d1a545aebc03ac1a47e7d9cb40c0f59f17d65fdaf819f7a6) = 97 , [ambisonicACN62](#a7011c4aff026f4b48d1a545aebc03ac1a5a9cf7d2f8fb803807bd00d464c9b541) = 98 ,     [ambisonicACN63](#a7011c4aff026f4b48d1a545aebc03ac1af6b3059e7c154dd1378c9a2d8181cd00) = 99 , [discreteChannel0](#a7011c4aff026f4b48d1a545aebc03ac1ae86f96bfc79db6801d76c9592a698193) = 128   } |
|  | Represents different audio channel types. [More...](#a7011c4aff026f4b48d1a545aebc03ac1) |
| enum | { [maxChannelsOfNamedLayout](#a2f13c9c63ad324062b27576f3b58ae07a87479f6f6ff660a38fdf29a51ac48ea2) = 64 } |

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) ()=default |
|  | Creates an empty channel set. |
| int | [getAmbisonicOrder](#a02197e6f777b6ea77074e090465cd5aa) () const |
|  | Returns the order of the ambisonic layout represented by this [AudioChannelSet](classjuce_1_1AudioChannelSet.html "Represents a set of audio channel types."). |
| void | [addChannel](#a7f1c1cc22416366080d2a134987836fa) ([ChannelType](#a7011c4aff026f4b48d1a545aebc03ac1) newChannelType) |
|  | Adds a channel to the set. |
| void | [removeChannel](#a355708c5b6bb06e24d97a172102e9f71) ([ChannelType](#a7011c4aff026f4b48d1a545aebc03ac1) newChannelType) |
|  | Removes a channel from the set. |
| int | [size](#a2d39f51ffbf2f5254334da58222e8634) () const noexcept |
|  | Returns the number of channels in the set. |
| bool | [isDisabled](#a5178d2124e4ddaec810c94e88c6c2998) () const noexcept |
|  | Returns true if there are no channels in the set. |
| [Array](classjuce_1_1Array.html)< [ChannelType](#a7011c4aff026f4b48d1a545aebc03ac1) > | [getChannelTypes](#a1302a5b132ddc60d862ed05f9e7ee4c5) () const |
|  | Returns an array of all the types in this channel set. |
| [ChannelType](#a7011c4aff026f4b48d1a545aebc03ac1) | [getTypeOfChannel](#ac0578787dbcfdfd409ea076eb1851d03) (int channelIndex) const noexcept |
|  | Returns the type of one of the channels in the set, by index. |
| int | [getChannelIndexForType](#ae85a9d85abe4de94c1b60ffd6acc1137) ([ChannelType](#a7011c4aff026f4b48d1a545aebc03ac1) type) const noexcept |
|  | Returns the index for a particular channel-type. |
| [String](classjuce_1_1String.html) | [getSpeakerArrangementAsString](#a9d61ed6666f80802ef33565f6506b0fb) () const |
|  | Returns a string containing a whitespace-separated list of speaker types corresponding to each channel. |
| [String](classjuce_1_1String.html) | [getDescription](#ae390bcbdcafc386349630270b8d99eac) () const |
|  | Returns the description of the current layout. |
| bool | [isDiscreteLayout](#a2e6445610e38da4d31c3f5b242454cb6) () const noexcept |
|  | Returns if this is a channel layout made-up of discrete channels. |
| void | [intersect](#ac8da3e54fe6df03757450d196e75cec7) (const [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) &other) |
|  | Intersect two channel layouts. |
| [int32](namespacejuce.html#ab1a8c446c6e1cd3e4bd845b255c0eade) | [getWaveChannelMask](#aee8c8233ea572c7a213b816c69532714) () const noexcept |
|  | Returns a WAVEFORMATEXTENSIBLE channelMask representation (typically used in .wav files) of the receiver. |
| bool | [operator==](#a36de55ae755b2e8bc43840059045362c) (const [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) &) const noexcept |
| bool | [operator!=](#a04c6c04dec47a1bc8412cffebe13231e) (const [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) &) const noexcept |
| bool | [operator<](#a395e73e2897a3d8a022d16fb972b6a52) (const [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) &) const noexcept |

|  |  |
| --- | --- |
| Static Public Member Functions | |
| static [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [disabled](#a4d6c5fe800c06f7fcd8918de15965d39) () |
|  | Creates a zero-channel set which can be used to indicate that a bus is disabled. |
| static [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [mono](#ae970d9878d7719476f9c0d2bb0f54415) () |
|  | Creates a one-channel mono set (centre). |
| static [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [stereo](#a565d78bdcd65187405ccb7ecca5b6ffb) () |
|  | Creates a set containing a stereo set (left, right). |
| static [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [createLCR](#a78ddcffb4952395082b5f432baff04fd) () |
|  | Creates a set containing an LCR set (left, right, centre). |
| static [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [createLRS](#a07d5d4a8c83f461fd75f69681f88114e) () |
|  | Creates a set containing an LRS set (left, right, surround). |
| static [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [createLCRS](#a891a24d753b8aa703030ab27fbf84e8f) () |
|  | Creates a set containing an LCRS set (left, right, centre, surround). |
| static [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [create5point0](#a43f109fe18e0dca5c892cabf3033b760) () |
|  | Creates a set for a 5.0 surround setup (left, right, centre, leftSurround, rightSurround). |
| static [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [create5point1](#a0e1a61acf324c2048a1e16fd3d4c05ad) () |
|  | Creates a set for a 5.1 surround setup (left, right, centre, leftSurround, rightSurround, LFE). |
| static [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [create6point0](#af7ad21b899e68c919fb708fff562b290) () |
|  | Creates a set for a 6.0 Cine surround setup (left, right, centre, leftSurround, rightSurround, centreSurround). |
| static [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [create6point1](#a85a9c75b38061b1947449918807f9157) () |
|  | Creates a set for a 6.1 Cine surround setup (left, right, centre, leftSurround, rightSurround, centreSurround, LFE). |
| static [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [create6point0Music](#a7107621c3d069ce6dfe58b5c6d8310d5) () |
|  | Creates a set for a 6.0 Music surround setup (left, right, leftSurround, rightSurround, leftSurroundSide, rightSurroundSide). |
| static [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [create6point1Music](#accfb0b87d97738f2a554c9ee66de3171) () |
|  | Creates a set for a 6.0 Music surround setup (left, right, leftSurround, rightSurround, leftSurroundSide, rightSurroundSide, LFE). |
| static [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [create7point0](#a283e2bf31a6188e2ff567c30171960b4) () |
|  | Creates a set for a DTS 7.0 surround setup (left, right, centre, leftSurroundSide, rightSurroundSide, leftSurroundRear, rightSurroundRear). |
| static [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [create7point0SDDS](#af32953fdfacf21c82d2d2b09cb1f3301) () |
|  | Creates a set for a SDDS 7.0 surround setup (left, right, centre, leftSurround, rightSurround, leftCentre, rightCentre). |
| static [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [create7point1](#a4e70e248b15ec64781f034116157bf6a) () |
|  | Creates a set for a DTS 7.1 surround setup (left, right, centre, leftSurroundSide, rightSurroundSide, leftSurroundRear, rightSurroundRear, LFE). |
| static [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [create7point1SDDS](#a79ef2dd729192dc86a2bc802b4491de4) () |
|  | Creates a set for a 7.1 surround setup (left, right, centre, leftSurround, rightSurround, leftCentre, rightCentre, LFE). |
| static [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [create5point0point2](#a03334801a4d4407eed41f929e992a400) () |
|  | Creates a set for a 5.0.2 surround setup (left, right, centre, leftSurround, rightSurround, topSideLeft, topSideRight). |
| static [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [create5point1point2](#a6e21f33647ecb3b167e9e41b6fc03b78) () |
|  | Creates a set for a 5.1.2 surround setup (left, right, centre, LFE, leftSurround, rightSurround, topSideLeft, topSideRight). |
| static [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [create5point0point4](#a6506e4c93fae06c16925cae1b05ba33f) () |
|  | Creates a set for a 5.0.4 surround setup (left, right, centre, leftSurround, rightSurround, topFrontLeft, topFrontRight, topRearLeft, topRearRight). |
| static [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [create5point1point4](#a31bc817b7e18554dc02479f6afd42e65) () |
|  | Creates a set for a 5.1.4 surround setup (left, right, centre, LFE, leftSurround, rightSurround, topFrontLeft, topFrontRight, topRearLeft, topRearRight). |
| static [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [create7point0point2](#a467733784c0aa11e6c9438efb2138be6) () |
|  | Creates a set for Dolby Atmos 7.0.2 surround setup (left, right, centre, leftSurroundSide, rightSurroundSide, leftSurroundRear, rightSurroundRear, topSideLeft, topSideRight). |
| static [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [create7point1point2](#a13672b456b6aa3f0f72967f3d41be044) () |
|  | Creates a set for Dolby Atmos 7.1.2 surround setup (left, right, centre, leftSurroundSide, rightSurroundSide, leftSurroundRear, rightSurroundRear, LFE, topSideLeft, topSideRight). |
| static [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [create7point0point4](#ad6e1aa69cc9b212a6670adb2d59b92ab) () |
|  | Creates a set for Dolby Atmos 7.0.4 surround setup (left, right, centre, leftSurroundSide, rightSurroundSide, leftSurroundRear, rightSurroundRear, topFrontLeft, topFrontRight, topRearLeft, topRearRight). |
| static [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [create7point1point4](#a439c4cc7056c03a187e66127ac46b2e5) () |
|  | Creates a set for Dolby Atmos 7.1.4 surround setup (left, right, centre, leftSurroundSide, rightSurroundSide, leftSurroundRear, rightSurroundRear, LFE, topFrontLeft, topFrontRight, topRearLeft, topRearRight). |
| static [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [create7point0point6](#a59b6cf67b459a4c58c32c3e76cf4ca46) () |
|  | Creates a set for 7.0.6 surround setup (left, right, centre, leftSurroundSide, rightSurroundSide, leftSurroundRear, rightSurroundRear, topFrontLeft, topFrontRight, topSideLeft, topSideRight, topRearLeft, topRearRight). |
| static [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [create7point1point6](#a1908d793ab1f2dd93bd8807ee93a7adb) () |
|  | Creates a set for Dolby Atmos 7.1.6 surround setup (left, right, centre, leftSurroundSide, rightSurroundSide, leftSurroundRear, rightSurroundRear, LFE, topFrontLeft, topFrontRight, topSideLeft, topSideRight, topRearLeft, topRearRight). |
| static [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [create9point0point4](#adbed06e578f8d3212968a8e228e0e71a) () |
|  | Creates a set for a 9.0.4 Atmos surround setup (left, right, centre, leftSurroundSide, rightSurroundSide, leftSurroundRear, rightSurroundRear, wideLeft, wideRight, topFrontLeft, topFrontRight, topRearLeft, topRearRight). |
| static [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [create9point1point4](#a91fa87f58de711edabbfa5497459da8e) () |
|  | Creates a set for a 9.1.4 Atmos surround setup (left, right, centre, LFE, leftSurroundSide, rightSurroundSide, leftSurroundRear, rightSurroundRear, wideLeft, wideRight, topFrontLeft, topFrontRight, topRearLeft, topRearRight). |
| static [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [create9point0point6](#a5d58152c0510c40adcf19c1f5f776cd3) () |
|  | Creates a set for a 9.0.6 Atmos surround setup (left, right, centre, LFE, leftSurroundSide, rightSurroundSide, leftSurroundRear, rightSurroundRear, wideLeft, wideRight, topFrontLeft, topFrontRight, topSideLeft, topSideRight, topRearLeft, topRearRight). |
| static [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [create9point1point6](#a087008a18f1fc923c9652cb628eba0a2) () |
|  | Creates a set for a 9.1.6 Atmos surround setup (left, right, centre, LFE, leftSurroundSide, rightSurroundSide, leftSurroundRear, rightSurroundRear, wideLeft, wideRight, topFrontLeft, topFrontRight, topSideLeft, topSideRight, topRearLeft, topRearRight). |
| static [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [create9point0point4ITU](#a822685effe885ff781140756063c8493) () |
|  | Creates a set for a 9.0.4 ITU surround setup: left, right, centre, leftSurround, rightSurround, leftCentre, rightCentre, leftSurroundSide, rightSurroundSide, topFrontLeft, topFrontRight, topRearLeft, topRearRight. |
| static [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [create9point1point4ITU](#a49a37a8cf6aa9d607e8e250bcabbe670) () |
|  | Creates a set for a 9.1.4 ITU surround setup. |
| static [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [create9point0point6ITU](#a5809f1b7293d49388447f98516e9ad31) () |
|  | Creates a set for a 9.0.6 ITU surround setup. |
| static [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [create9point1point6ITU](#a5328c62eae25948494aff03fc5b12ee3) () |
|  | Creates a set for a 9.1.6 ITU surround setup. |
| static [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [quadraphonic](#a0d3453b4dd565cbca47936bded8a4d58) () |
|  | Creates a set for quadraphonic surround setup (left, right, leftSurround, rightSurround). |
| static [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [pentagonal](#a9aa4c2756749457c0a7e90c32cc0822f) () |
|  | Creates a set for pentagonal surround setup (left, right, centre, leftSurroundRear, rightSurroundRear). |
| static [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [hexagonal](#a2f168163200ecb42575b40ad4f595314) () |
|  | Creates a set for hexagonal surround setup (left, right, leftSurroundRear, rightSurroundRear, centre, surroundCentre). |
| static [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [octagonal](#a71e0daa81658a79fa94750c43a60a7ca) () |
|  | Creates a set for octagonal surround setup (left, right, leftSurround, rightSurround, centre, centreSurround, wideLeft, wideRight). |
| static [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [ambisonic](#acc38a4889b533f02569845d937bac4f1) (int order=1) |
|  | Creates a set for ACN, SN3D normalised ambisonic surround setups with a given order. |
| static [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [discreteChannels](#a76d647bbb3eb350988323252e4ef0aba) (int numChannels) |
|  | Creates a set of untyped discrete channels. |
| static [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [canonicalChannelSet](#a6ddcd651e0330425500a04796c5fd848) (int numChannels) |
|  | Create a canonical channel set for a given number of channels. |
| static [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [namedChannelSet](#a67f6d150cc8c30a63823b1b094a9c08c) (int numChannels) |
|  | Create a channel set for a given number of channels which is non-discrete. |
| static [Array](classjuce_1_1Array.html)< [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) > [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [channelSetsWithNumberOfChannels](#aabaf5f990d10cdd6b0f9c9ab650bdefe) (int numChannels) |
|  | Return an array of channel sets which have a given number of channels. |
| static [String](classjuce_1_1String.html) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [getChannelTypeName](#a47bc95af861c47858073c3b92687b5bd) ([ChannelType](#a7011c4aff026f4b48d1a545aebc03ac1)) |
|  | Returns the name of a given channel type. |
| static [String](classjuce_1_1String.html) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [getAbbreviatedChannelTypeName](#a42bc771e97a088d921e12e34a4eecb78) ([ChannelType](#a7011c4aff026f4b48d1a545aebc03ac1)) |
|  | Returns the abbreviated name of a channel type. |
| static [ChannelType](#a7011c4aff026f4b48d1a545aebc03ac1) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [getChannelTypeFromAbbreviation](#a3cb8f70ee470da44d87b500d39d91024) (const [String](classjuce_1_1String.html) &abbreviation) |
|  | Returns the channel type from an abbreviated name. |
| static [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) | [fromAbbreviatedString](#afd069065ffbf678848708d8662e5b910) (const [String](classjuce_1_1String.html) &set) |
|  | Returns an [AudioChannelSet](classjuce_1_1AudioChannelSet.html "Represents a set of audio channel types.") from a string returned by getSpeakerArrangementAsString. |
| static [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [channelSetWithChannels](#a851d224405b737942ffb7ff10d54c163) (const [Array](classjuce_1_1Array.html)< [ChannelType](#a7011c4aff026f4b48d1a545aebc03ac1) > &) |
|  | Creates a channel set for a list of channel types. |
| static [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) | [fromWaveChannelMask](#a03e6b51241cbf1963f1196272af6738b) ([int32](namespacejuce.html#ab1a8c446c6e1cd3e4bd845b255c0eade) dwChannelMask) |
|  | Create an [AudioChannelSet](classjuce_1_1AudioChannelSet.html "Represents a set of audio channel types.") from a WAVEFORMATEXTENSIBLE channelMask (typically used in .wav files). |
| static int | [getAmbisonicOrderForNumChannels](#ae5b94ad034d5a8a86ecf8a23295499e3) (int numChannels, int maxOrderToCheck=7) |
|  | Returns the ambisonic order that includes exactly numChannels, or -1 if no supported ambisonic order contains exactly numChannels. |

## Member Enums

## [◆](#a7011c4aff026f4b48d1a545aebc03ac1)ChannelType

|  |
| --- |
| enum [juce::AudioChannelSet::ChannelType](#a7011c4aff026f4b48d1a545aebc03ac1) |

Represents different audio channel types.

| Enumerator | |
| --- | --- |
| unknown | Unknown channel type. |
| left | L channel. |
| right | R channel. |
| centre | C channel.  (Sometimes M for mono) |
| LFE | LFE channel. |
| leftSurround | Ls channel. |
| rightSurround | Rs channel. |
| leftCentre | Lc (AAX/VST), Lc used as Lss in AU for most layouts. |
| rightCentre | Rc (AAX/VST), Rc used as Rss in AU for most layouts. |
| centreSurround | Cs/S channel. |
| surround | Same as Centre Surround channel. |
| leftSurroundSide | Lss (AXX), Side Left "Sl" (VST), Left Centre "LC" (AU) channel. |
| rightSurroundSide | Rss (AXX), Side right "Sr" (VST), Right Centre "Rc" (AU) channel. |
| topMiddle | Top Middle channel. |
| topFrontLeft | Top Front Left channel. |
| topFrontCentre | Top Front Centre channel. |
| topFrontRight | Top Front Right channel. |
| topRearLeft | Top Rear Left channel. |
| topRearCentre | Top Rear Centre channel. |
| topRearRight | Top Rear Right channel. |
| LFE2 | Second LFE channel. |
| leftSurroundRear | Lsr (AAX), Lcs (VST), Rls (AU) channel. |
| rightSurroundRear | Rsr (AAX), Rcs (VST), Rrs (AU) channel. |
| wideLeft | Wide Left channel. |
| wideRight | Wide Right channel. |
| topSideLeft | Lts (AAX), Tsl (VST), Ltm (AU) channel for Dolby Atmos. |
| topSideRight | Rts (AAX), Tsr (VST), Rtm (AU) channel for Dolby Atmos. |
| ambisonicACN0 | Zero-th ambisonic channel number 0. |
| ambisonicACN1 | First-order ambisonic channel number 1. |
| ambisonicACN2 | First-order ambisonic channel number 2. |
| ambisonicACN3 | First-order ambisonic channel number 3. |
| ambisonicACN4 | Second-order ambisonic channel number 4. |
| ambisonicACN5 | Second-order ambisonic channel number 5. |
| ambisonicACN6 | Second-order ambisonic channel number 6. |
| ambisonicACN7 | Second-order ambisonic channel number 7. |
| ambisonicACN8 | Second-order ambisonic channel number 8. |
| ambisonicACN9 | Third-order ambisonic channel number 9. |
| ambisonicACN10 | Third-order ambisonic channel number 10. |
| ambisonicACN11 | Third-order ambisonic channel number 11. |
| ambisonicACN12 | Third-order ambisonic channel number 12. |
| ambisonicACN13 | Third-order ambisonic channel number 13. |
| ambisonicACN14 | Third-order ambisonic channel number 14. |
| ambisonicACN15 | Third-order ambisonic channel number 15. |
| ambisonicACN16 | Fourth-order ambisonic channel number 16. |
| ambisonicACN17 | Fourth-order ambisonic channel number 17. |
| ambisonicACN18 | Fourth-order ambisonic channel number 18. |
| ambisonicACN19 | Fourth-order ambisonic channel number 19. |
| ambisonicACN20 | Fourth-order ambisonic channel number 20. |
| ambisonicACN21 | Fourth-order ambisonic channel number 21. |
| ambisonicACN22 | Fourth-order ambisonic channel number 22. |
| ambisonicACN23 | Fourth-order ambisonic channel number 23. |
| ambisonicACN24 | Fourth-order ambisonic channel number 24. |
| ambisonicACN25 | Fifth-order ambisonic channel number 25. |
| ambisonicACN26 | Fifth-order ambisonic channel number 26. |
| ambisonicACN27 | Fifth-order ambisonic channel number 27. |
| ambisonicACN28 | Fifth-order ambisonic channel number 28. |
| ambisonicACN29 | Fifth-order ambisonic channel number 29. |
| ambisonicACN30 | Fifth-order ambisonic channel number 30. |
| ambisonicACN31 | Fifth-order ambisonic channel number 31. |
| ambisonicACN32 | Fifth-order ambisonic channel number 32. |
| ambisonicACN33 | Fifth-order ambisonic channel number 33. |
| ambisonicACN34 | Fifth-order ambisonic channel number 34. |
| ambisonicACN35 | Fifth-order ambisonic channel number 35. |
| ambisonicW | Same as zero-th ambisonic channel number 0. |
| ambisonicX | Same as first-order ambisonic channel number 3. |
| ambisonicY | Same as first-order ambisonic channel number 1. |
| ambisonicZ | Same as first-order ambisonic channel number 2. |
| bottomFrontLeft | Bottom Front Left (Bfl). |
| bottomFrontCentre | Bottom Front Centre (Bfc). |
| bottomFrontRight | Bottom Front Right (Bfr). |
| proximityLeft | Proximity Left (Pl). |
| proximityRight | Proximity Right (Pr). |
| bottomSideLeft | Bottom Side Left (Bsl). |
| bottomSideRight | Bottom Side Right (Bsr). |
| bottomRearLeft | Bottom Rear Left (Brl). |
| bottomRearCentre | Bottom Rear Center (Brc). |
| bottomRearRight | Bottom Rear Right (Brr). |
| ambisonicACN36 | Sixth-order ambisonic channel number 36. |
| ambisonicACN37 | Sixth-order ambisonic channel number 37. |
| ambisonicACN38 | Sixth-order ambisonic channel number 38. |
| ambisonicACN39 | Sixth-order ambisonic channel number 39. |
| ambisonicACN40 | Sixth-order ambisonic channel number 40. |
| ambisonicACN41 | Sixth-order ambisonic channel number 41. |
| ambisonicACN42 | Sixth-order ambisonic channel number 42. |
| ambisonicACN43 | Sixth-order ambisonic channel number 43. |
| ambisonicACN44 | Sixth-order ambisonic channel number 44. |
| ambisonicACN45 | Sixth-order ambisonic channel number 45. |
| ambisonicACN46 | Sixth-order ambisonic channel number 46. |
| ambisonicACN47 | Sixth-order ambisonic channel number 47. |
| ambisonicACN48 | Sixth-order ambisonic channel number 48. |
| ambisonicACN49 | Seventh-order ambisonic channel number 49. |
| ambisonicACN50 | Seventh-order ambisonic channel number 50. |
| ambisonicACN51 | Seventh-order ambisonic channel number 51. |
| ambisonicACN52 | Seventh-order ambisonic channel number 52. |
| ambisonicACN53 | Seventh-order ambisonic channel number 53. |
| ambisonicACN54 | Seventh-order ambisonic channel number 54. |
| ambisonicACN55 | Seventh-order ambisonic channel number 55. |
| ambisonicACN56 | Seventh-order ambisonic channel number 56. |
| ambisonicACN57 | Seventh-order ambisonic channel number 57. |
| ambisonicACN58 | Seventh-order ambisonic channel number 58. |
| ambisonicACN59 | Seventh-order ambisonic channel number 59. |
| ambisonicACN60 | Seventh-order ambisonic channel number 60. |
| ambisonicACN61 | Seventh-order ambisonic channel number 61. |
| ambisonicACN62 | Seventh-order ambisonic channel number 62. |
| ambisonicACN63 | Seventh-order ambisonic channel number 63. |
| discreteChannel0 | Non-typed individual channels are indexed upwards from this value. |

## [◆](#a2f13c9c63ad324062b27576f3b58ae07)anonymous enum

|  |
| --- |
| anonymous enum |

| Enumerator | |
| --- | --- |
| maxChannelsOfNamedLayout |  |

## Constructors and Destructors

## [◆](#a2f75add8eb88b23c6108e8020f6a440f)AudioChannelSet()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | juce::AudioChannelSet::AudioChannelSet | ( |  | ) |  | | default |

Creates an empty channel set.

You can call addChannel to add channels to the set.

Referenced by [ambisonic()](#acc38a4889b533f02569845d937bac4f1), [canonicalChannelSet()](#a6ddcd651e0330425500a04796c5fd848), [juce::SpeakerMappings::channelSetToVstArrangement()](structjuce_1_1SpeakerMappings.html#ae1af9d83ab7845970cf1495dcc7b1e30), [juce::SpeakerMappings::channelSetToVstArrangementType()](structjuce_1_1SpeakerMappings.html#abeced4f91979519991378264d8a93559), [channelSetWithChannels()](#a851d224405b737942ffb7ff10d54c163), [create5point0()](#a43f109fe18e0dca5c892cabf3033b760), [create5point0point2()](#a03334801a4d4407eed41f929e992a400), [create5point0point4()](#a6506e4c93fae06c16925cae1b05ba33f), [create5point1()](#a0e1a61acf324c2048a1e16fd3d4c05ad), [create5point1point2()](#a6e21f33647ecb3b167e9e41b6fc03b78), [create5point1point4()](#a31bc817b7e18554dc02479f6afd42e65), [create6point0()](#af7ad21b899e68c919fb708fff562b290), [create6point0Music()](#a7107621c3d069ce6dfe58b5c6d8310d5), [create6point1()](#a85a9c75b38061b1947449918807f9157), [create6point1Music()](#accfb0b87d97738f2a554c9ee66de3171), [create7point0()](#a283e2bf31a6188e2ff567c30171960b4), [create7point0point2()](#a467733784c0aa11e6c9438efb2138be6), [create7point0point4()](#ad6e1aa69cc9b212a6670adb2d59b92ab), [create7point0point6()](#a59b6cf67b459a4c58c32c3e76cf4ca46), [create7point0SDDS()](#af32953fdfacf21c82d2d2b09cb1f3301), [create7point1()](#a4e70e248b15ec64781f034116157bf6a), [create7point1point2()](#a13672b456b6aa3f0f72967f3d41be044), [create7point1point4()](#a439c4cc7056c03a187e66127ac46b2e5), [create7point1point6()](#a1908d793ab1f2dd93bd8807ee93a7adb), [create7point1SDDS()](#a79ef2dd729192dc86a2bc802b4491de4), [create9point0point4()](#adbed06e578f8d3212968a8e228e0e71a), [create9point0point4ITU()](#a822685effe885ff781140756063c8493), [create9point0point6()](#a5d58152c0510c40adcf19c1f5f776cd3), [create9point0point6ITU()](#a5809f1b7293d49388447f98516e9ad31), [create9point1point4()](#a91fa87f58de711edabbfa5497459da8e), [create9point1point4ITU()](#a49a37a8cf6aa9d607e8e250bcabbe670), [create9point1point6()](#a087008a18f1fc923c9652cb628eba0a2), [create9point1point6ITU()](#a5328c62eae25948494aff03fc5b12ee3), [createLCR()](#a78ddcffb4952395082b5f432baff04fd), [createLCRS()](#a891a24d753b8aa703030ab27fbf84e8f), [createLRS()](#a07d5d4a8c83f461fd75f69681f88114e), [disabled()](#a4d6c5fe800c06f7fcd8918de15965d39), [discreteChannels()](#a76d647bbb3eb350988323252e4ef0aba), [fromAbbreviatedString()](#afd069065ffbf678848708d8662e5b910), [fromWaveChannelMask()](#a03e6b51241cbf1963f1196272af6738b), [hexagonal()](#a2f168163200ecb42575b40ad4f595314), [intersect()](#ac8da3e54fe6df03757450d196e75cec7), [mono()](#ae970d9878d7719476f9c0d2bb0f54415), [namedChannelSet()](#a67f6d150cc8c30a63823b1b094a9c08c), [octagonal()](#a71e0daa81658a79fa94750c43a60a7ca), [operator!=()](#a04c6c04dec47a1bc8412cffebe13231e), [operator<()](#a395e73e2897a3d8a022d16fb972b6a52), [operator==()](#a36de55ae755b2e8bc43840059045362c), [pentagonal()](#a9aa4c2756749457c0a7e90c32cc0822f), [quadraphonic()](#a0d3453b4dd565cbca47936bded8a4d58), [stereo()](#a565d78bdcd65187405ccb7ecca5b6ffb), [juce::SpeakerMappings::vstArrangementTypeToChannelSet()](structjuce_1_1SpeakerMappings.html#ad0982e24c5ee097098c96c2096a36ede), [juce::SpeakerMappings::vstArrangementTypeToChannelSet()](structjuce_1_1SpeakerMappings.html#a8f865e2e3947b6955f19adeeacdd908c), and [juce::SpeakerMappings::VstSpeakerConfigurationHolder::VstSpeakerConfigurationHolder()](classjuce_1_1SpeakerMappings_1_1VstSpeakerConfigurationHolder.html#a54d835bd59a7421be5ec6aa8a3301231).

## Member Functions

## [◆](#a4d6c5fe800c06f7fcd8918de15965d39)disabled()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::disabled | ( |  | ) |  | | static |

Creates a zero-channel set which can be used to indicate that a bus is disabled.

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

Referenced by [juce::SpeakerMappings::channelSetToVstArrangementType()](structjuce_1_1SpeakerMappings.html#abeced4f91979519991378264d8a93559), and [juce::SpeakerMappings::vstArrangementTypeToChannelSet()](structjuce_1_1SpeakerMappings.html#a8f865e2e3947b6955f19adeeacdd908c).

## [◆](#ae970d9878d7719476f9c0d2bb0f54415)mono()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::mono | ( |  | ) |  | | static |

Creates a one-channel mono set (centre).

Is equivalent to: kMonoAAX (VST), AAX\_eStemFormat\_Mono (AAX), kAudioChannelLayoutTag\_Mono (CoreAudio)

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

Referenced by [juce::SpeakerMappings::channelSetToVstArrangementType()](structjuce_1_1SpeakerMappings.html#abeced4f91979519991378264d8a93559), and [juce::SpeakerMappings::vstArrangementTypeToChannelSet()](structjuce_1_1SpeakerMappings.html#a8f865e2e3947b6955f19adeeacdd908c).

## [◆](#a565d78bdcd65187405ccb7ecca5b6ffb)stereo()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::stereo | ( |  | ) |  | | static |

Creates a set containing a stereo set (left, right).

Is equivalent to: kStereo (VST), AAX\_eStemFormat\_Stereo (AAX), kAudioChannelLayoutTag\_Stereo (CoreAudio)

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

Referenced by [juce::SpeakerMappings::channelSetToVstArrangementType()](structjuce_1_1SpeakerMappings.html#abeced4f91979519991378264d8a93559), and [juce::SpeakerMappings::vstArrangementTypeToChannelSet()](structjuce_1_1SpeakerMappings.html#a8f865e2e3947b6955f19adeeacdd908c).

## [◆](#a78ddcffb4952395082b5f432baff04fd)createLCR()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::createLCR | ( |  | ) |  | | static |

Creates a set containing an LCR set (left, right, centre).

Is equivalent to: k30Cine (VST), AAX\_eStemFormat\_LCR (AAX), kAudioChannelLayoutTag\_MPEG\_3\_0\_A (CoreAudio)

This format is referred to as "LRC" in Cubase. This format is referred to as "LCR" in Pro Tools.

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

Referenced by [juce::SpeakerMappings::channelSetToVstArrangementType()](structjuce_1_1SpeakerMappings.html#abeced4f91979519991378264d8a93559), and [juce::SpeakerMappings::vstArrangementTypeToChannelSet()](structjuce_1_1SpeakerMappings.html#a8f865e2e3947b6955f19adeeacdd908c).

## [◆](#a07d5d4a8c83f461fd75f69681f88114e)createLRS()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::createLRS | ( |  | ) |  | | static |

Creates a set containing an LRS set (left, right, surround).

Is equivalent to: k30Music (VST), n/a (AAX), kAudioChannelLayoutTag\_ITU\_2\_1 (CoreAudio)

This format is referred to as "LRS" in Cubase.

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

Referenced by [juce::SpeakerMappings::channelSetToVstArrangementType()](structjuce_1_1SpeakerMappings.html#abeced4f91979519991378264d8a93559), and [juce::SpeakerMappings::vstArrangementTypeToChannelSet()](structjuce_1_1SpeakerMappings.html#a8f865e2e3947b6955f19adeeacdd908c).

## [◆](#a891a24d753b8aa703030ab27fbf84e8f)createLCRS()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::createLCRS | ( |  | ) |  | | static |

Creates a set containing an LCRS set (left, right, centre, surround).

Is equivalent to: k40Cine (VST), AAX\_eStemFormat\_LCRS (AAX), kAudioChannelLayoutTag\_MPEG\_4\_0\_A (CoreAudio)

This format is referred to as "LCRS (Pro Logic)" in Logic Pro. This format is referred to as "LRCS" in Cubase. This format is referred to as "LCRS" in Pro Tools.

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

Referenced by [juce::SpeakerMappings::channelSetToVstArrangementType()](structjuce_1_1SpeakerMappings.html#abeced4f91979519991378264d8a93559), and [juce::SpeakerMappings::vstArrangementTypeToChannelSet()](structjuce_1_1SpeakerMappings.html#a8f865e2e3947b6955f19adeeacdd908c).

## [◆](#a43f109fe18e0dca5c892cabf3033b760)create5point0()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::create5point0 | ( |  | ) |  | | static |

Creates a set for a 5.0 surround setup (left, right, centre, leftSurround, rightSurround).

Is equivalent to: k50 (VST), AAX\_eStemFormat\_5\_0 (AAX), kAudioChannelLayoutTag\_MPEG\_5\_0\_A (CoreAudio)

This format is referred to as "5.0" in Cubase. This format is referred to as "5.0" in Pro Tools.

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

Referenced by [juce::SpeakerMappings::channelSetToVstArrangementType()](structjuce_1_1SpeakerMappings.html#abeced4f91979519991378264d8a93559), and [juce::SpeakerMappings::vstArrangementTypeToChannelSet()](structjuce_1_1SpeakerMappings.html#a8f865e2e3947b6955f19adeeacdd908c).

## [◆](#a0e1a61acf324c2048a1e16fd3d4c05ad)create5point1()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::create5point1 | ( |  | ) |  | | static |

Creates a set for a 5.1 surround setup (left, right, centre, leftSurround, rightSurround, LFE).

Is equivalent to: k51 (VST), AAX\_eStemFormat\_5\_1 (AAX), kAudioChannelLayoutTag\_MPEG\_5\_1\_A (CoreAudio)

This format is referred to as "5.1 (ITU 775)" in Logic Pro. This format is referred to as "5.1" in Cubase. This format is referred to as "5.1" in Pro Tools.

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

Referenced by [juce::SpeakerMappings::channelSetToVstArrangementType()](structjuce_1_1SpeakerMappings.html#abeced4f91979519991378264d8a93559), and [juce::SpeakerMappings::vstArrangementTypeToChannelSet()](structjuce_1_1SpeakerMappings.html#a8f865e2e3947b6955f19adeeacdd908c).

## [◆](#af7ad21b899e68c919fb708fff562b290)create6point0()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::create6point0 | ( |  | ) |  | | static |

Creates a set for a 6.0 Cine surround setup (left, right, centre, leftSurround, rightSurround, centreSurround).

Is equivalent to: k60Cine (VST), AAX\_eStemFormat\_6\_0 (AAX), kAudioChannelLayoutTag\_AudioUnit\_6\_0 (CoreAudio)

Logic Pro incorrectly uses this for the surround format labeled "6.1 (ES/EX)". This format is referred to as "6.0 Cine" in Cubase. This format is referred to as "6.0" in Pro Tools.

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

Referenced by [juce::SpeakerMappings::channelSetToVstArrangementType()](structjuce_1_1SpeakerMappings.html#abeced4f91979519991378264d8a93559), and [juce::SpeakerMappings::vstArrangementTypeToChannelSet()](structjuce_1_1SpeakerMappings.html#a8f865e2e3947b6955f19adeeacdd908c).

## [◆](#a85a9c75b38061b1947449918807f9157)create6point1()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::create6point1 | ( |  | ) |  | | static |

Creates a set for a 6.1 Cine surround setup (left, right, centre, leftSurround, rightSurround, centreSurround, LFE).

Is equivalent to: k61Cine (VST), AAX\_eStemFormat\_6\_1 (AAX), kAudioChannelLayoutTag\_MPEG\_6\_1\_A (CoreAudio)

This format is referred to as "6.1" in Pro Tools.

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

Referenced by [juce::SpeakerMappings::channelSetToVstArrangementType()](structjuce_1_1SpeakerMappings.html#abeced4f91979519991378264d8a93559), and [juce::SpeakerMappings::vstArrangementTypeToChannelSet()](structjuce_1_1SpeakerMappings.html#a8f865e2e3947b6955f19adeeacdd908c).

## [◆](#a7107621c3d069ce6dfe58b5c6d8310d5)create6point0Music()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::create6point0Music | ( |  | ) |  | | static |

Creates a set for a 6.0 Music surround setup (left, right, leftSurround, rightSurround, leftSurroundSide, rightSurroundSide).

Is equivalent to: k60Music (VST), n/a (AAX), kAudioChannelLayoutTag\_DTS\_6\_0\_A (CoreAudio)

This format is referred to as "6.0 Music" in Cubase.

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

Referenced by [juce::SpeakerMappings::channelSetToVstArrangementType()](structjuce_1_1SpeakerMappings.html#abeced4f91979519991378264d8a93559), and [juce::SpeakerMappings::vstArrangementTypeToChannelSet()](structjuce_1_1SpeakerMappings.html#a8f865e2e3947b6955f19adeeacdd908c).

## [◆](#accfb0b87d97738f2a554c9ee66de3171)create6point1Music()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::create6point1Music | ( |  | ) |  | | static |

Creates a set for a 6.0 Music surround setup (left, right, leftSurround, rightSurround, leftSurroundSide, rightSurroundSide, LFE).

Is equivalent to: k61Music (VST), n/a (AAX), kAudioChannelLayoutTag\_DTS\_6\_1\_A (CoreAudio)

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

Referenced by [juce::SpeakerMappings::channelSetToVstArrangementType()](structjuce_1_1SpeakerMappings.html#abeced4f91979519991378264d8a93559), and [juce::SpeakerMappings::vstArrangementTypeToChannelSet()](structjuce_1_1SpeakerMappings.html#a8f865e2e3947b6955f19adeeacdd908c).

## [◆](#a283e2bf31a6188e2ff567c30171960b4)create7point0()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::create7point0 | ( |  | ) |  | | static |

Creates a set for a DTS 7.0 surround setup (left, right, centre, leftSurroundSide, rightSurroundSide, leftSurroundRear, rightSurroundRear).

Is equivalent to: k70Music (VST), AAX\_eStemFormat\_7\_0\_DTS (AAX), kAudioChannelLayoutTag\_AudioUnit\_7\_0 (CoreAudio)

This format is referred to as "7.0" in Pro Tools.

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

Referenced by [juce::SpeakerMappings::channelSetToVstArrangementType()](structjuce_1_1SpeakerMappings.html#abeced4f91979519991378264d8a93559), and [juce::SpeakerMappings::vstArrangementTypeToChannelSet()](structjuce_1_1SpeakerMappings.html#a8f865e2e3947b6955f19adeeacdd908c).

## [◆](#af32953fdfacf21c82d2d2b09cb1f3301)create7point0SDDS()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::create7point0SDDS | ( |  | ) |  | | static |

Creates a set for a SDDS 7.0 surround setup (left, right, centre, leftSurround, rightSurround, leftCentre, rightCentre).

Is equivalent to: k70Cine (VST), AAX\_eStemFormat\_7\_0\_SDDS (AAX), kAudioChannelLayoutTag\_AudioUnit\_7\_0\_Front (CoreAudio)

This format is referred to as "7.0 SDDS" in Pro Tools.

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

Referenced by [juce::SpeakerMappings::channelSetToVstArrangementType()](structjuce_1_1SpeakerMappings.html#abeced4f91979519991378264d8a93559), and [juce::SpeakerMappings::vstArrangementTypeToChannelSet()](structjuce_1_1SpeakerMappings.html#a8f865e2e3947b6955f19adeeacdd908c).

## [◆](#a4e70e248b15ec64781f034116157bf6a)create7point1()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::create7point1 | ( |  | ) |  | | static |

Creates a set for a DTS 7.1 surround setup (left, right, centre, leftSurroundSide, rightSurroundSide, leftSurroundRear, rightSurroundRear, LFE).

Is equivalent to: k71CineSideFill (VST), AAX\_eStemFormat\_7\_1\_DTS (AAX), kAudioChannelLayoutTag\_MPEG\_7\_1\_C/kAudioChannelLayoutTag\_ITU\_3\_4\_1 (CoreAudio)

This format is referred to as "7.1 (3/4.1)" in Logic Pro. This format is referred to as "7.1" in Pro Tools.

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

Referenced by [juce::SpeakerMappings::channelSetToVstArrangementType()](structjuce_1_1SpeakerMappings.html#abeced4f91979519991378264d8a93559), and [juce::SpeakerMappings::vstArrangementTypeToChannelSet()](structjuce_1_1SpeakerMappings.html#a8f865e2e3947b6955f19adeeacdd908c).

## [◆](#a79ef2dd729192dc86a2bc802b4491de4)create7point1SDDS()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::create7point1SDDS | ( |  | ) |  | | static |

Creates a set for a 7.1 surround setup (left, right, centre, leftSurround, rightSurround, leftCentre, rightCentre, LFE).

Is equivalent to: k71Cine (VST), AAX\_eStemFormat\_7\_1\_SDDS (AAX), kAudioChannelLayoutTag\_MPEG\_7\_1\_A (CoreAudio)

This format is referred to as "7.1 (SDDS)" in Logic Pro. This format is referred to as "7.1 SDDS" in Pro Tools.

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

Referenced by [juce::SpeakerMappings::channelSetToVstArrangementType()](structjuce_1_1SpeakerMappings.html#abeced4f91979519991378264d8a93559), and [juce::SpeakerMappings::vstArrangementTypeToChannelSet()](structjuce_1_1SpeakerMappings.html#a8f865e2e3947b6955f19adeeacdd908c).

## [◆](#a03334801a4d4407eed41f929e992a400)create5point0point2()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::create5point0point2 | ( |  | ) |  | | static |

Creates a set for a 5.0.2 surround setup (left, right, centre, leftSurround, rightSurround, topSideLeft, topSideRight).

Is equivalent to: AAX\_eStemFormat\_5\_0\_2 (AAX).

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a6e21f33647ecb3b167e9e41b6fc03b78)create5point1point2()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::create5point1point2 | ( |  | ) |  | | static |

Creates a set for a 5.1.2 surround setup (left, right, centre, LFE, leftSurround, rightSurround, topSideLeft, topSideRight).

Is equivalent to: kAudioChannelLayoutTag\_Atmos\_5\_1\_2 (CoreAudio).

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a6506e4c93fae06c16925cae1b05ba33f)create5point0point4()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::create5point0point4 | ( |  | ) |  | | static |

Creates a set for a 5.0.4 surround setup (left, right, centre, leftSurround, rightSurround, topFrontLeft, topFrontRight, topRearLeft, topRearRight).

Is equivalent to: AAX\_eStemFormat\_5\_0\_4 (AAX).

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a31bc817b7e18554dc02479f6afd42e65)create5point1point4()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::create5point1point4 | ( |  | ) |  | | static |

Creates a set for a 5.1.4 surround setup (left, right, centre, LFE, leftSurround, rightSurround, topFrontLeft, topFrontRight, topRearLeft, topRearRight).

Is equivalent to: kAudioChannelLayoutTag\_Atmos\_5\_1\_4 (CoreAudio).

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a467733784c0aa11e6c9438efb2138be6)create7point0point2()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::create7point0point2 | ( |  | ) |  | | static |

Creates a set for Dolby Atmos 7.0.2 surround setup (left, right, centre, leftSurroundSide, rightSurroundSide, leftSurroundRear, rightSurroundRear, topSideLeft, topSideRight).

Is equivalent to: n/a (VST), AAX\_eStemFormat\_7\_0\_2 (AAX), n/a (CoreAudio)

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a13672b456b6aa3f0f72967f3d41be044)create7point1point2()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::create7point1point2 | ( |  | ) |  | | static |

Creates a set for Dolby Atmos 7.1.2 surround setup (left, right, centre, leftSurroundSide, rightSurroundSide, leftSurroundRear, rightSurroundRear, LFE, topSideLeft, topSideRight).

Is equivalent to: k71\_2 (VST), AAX\_eStemFormat\_7\_1\_2 (AAX), kAudioChannelLayoutTag\_Atmos\_7\_1\_2 (CoreAudio)

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#ad6e1aa69cc9b212a6670adb2d59b92ab)create7point0point4()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::create7point0point4 | ( |  | ) |  | | static |

Creates a set for Dolby Atmos 7.0.4 surround setup (left, right, centre, leftSurroundSide, rightSurroundSide, leftSurroundRear, rightSurroundRear, topFrontLeft, topFrontRight, topRearLeft, topRearRight).

Is equivalent to: n/a (VST), n/a (AAX), n/a (CoreAudio)

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a439c4cc7056c03a187e66127ac46b2e5)create7point1point4()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::create7point1point4 | ( |  | ) |  | | static |

Creates a set for Dolby Atmos 7.1.4 surround setup (left, right, centre, leftSurroundSide, rightSurroundSide, leftSurroundRear, rightSurroundRear, LFE, topFrontLeft, topFrontRight, topRearLeft, topRearRight).

Is equivalent to: k71\_4 (VST), n/a (AAX), kAudioChannelLayoutTag\_Atmos\_7\_1\_4 (CoreAudio)

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a59b6cf67b459a4c58c32c3e76cf4ca46)create7point0point6()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::create7point0point6 | ( |  | ) |  | | static |

Creates a set for 7.0.6 surround setup (left, right, centre, leftSurroundSide, rightSurroundSide, leftSurroundRear, rightSurroundRear, topFrontLeft, topFrontRight, topSideLeft, topSideRight, topRearLeft, topRearRight).

Is equivalent to: AAX\_eStemFormat\_7\_0\_6 (AAX).

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a1908d793ab1f2dd93bd8807ee93a7adb)create7point1point6()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::create7point1point6 | ( |  | ) |  | | static |

Creates a set for Dolby Atmos 7.1.6 surround setup (left, right, centre, leftSurroundSide, rightSurroundSide, leftSurroundRear, rightSurroundRear, LFE, topFrontLeft, topFrontRight, topSideLeft, topSideRight, topRearLeft, topRearRight).

Is equivalent to: k71\_6 (VST), n/a (AAX), n/a (CoreAudio)

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#adbed06e578f8d3212968a8e228e0e71a)create9point0point4()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::create9point0point4 | ( |  | ) |  | | static |

Creates a set for a 9.0.4 Atmos surround setup (left, right, centre, leftSurroundSide, rightSurroundSide, leftSurroundRear, rightSurroundRear, wideLeft, wideRight, topFrontLeft, topFrontRight, topRearLeft, topRearRight).

Is equivalent to: k90\_4\_W (VST3), AAX\_eStemFormat\_9\_0\_4 (AAX).

See also
:   [create9point0point4ITU()](#a822685effe885ff781140756063c8493 "Creates a set for a 9.0.4 ITU surround setup: left, right, centre, leftSurround, rightSurround,...")

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a91fa87f58de711edabbfa5497459da8e)create9point1point4()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::create9point1point4 | ( |  | ) |  | | static |

Creates a set for a 9.1.4 Atmos surround setup (left, right, centre, LFE, leftSurroundSide, rightSurroundSide, leftSurroundRear, rightSurroundRear, wideLeft, wideRight, topFrontLeft, topFrontRight, topRearLeft, topRearRight).

Is equivalent to: k91\_4\_W (VST3), AAX\_eStemFormat\_9\_1\_4 (AAX).

See also
:   [create9point1point4ITU()](#a49a37a8cf6aa9d607e8e250bcabbe670 "Creates a set for a 9.1.4 ITU surround setup.")

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a5d58152c0510c40adcf19c1f5f776cd3)create9point0point6()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::create9point0point6 | ( |  | ) |  | | static |

Creates a set for a 9.0.6 Atmos surround setup (left, right, centre, LFE, leftSurroundSide, rightSurroundSide, leftSurroundRear, rightSurroundRear, wideLeft, wideRight, topFrontLeft, topFrontRight, topSideLeft, topSideRight, topRearLeft, topRearRight).

Is equivalent to: k90\_6\_W (VST3), AAX\_eStemFormat\_9\_0\_6 (AAX).

See also
:   [create9point0point6ITU()](#a5809f1b7293d49388447f98516e9ad31 "Creates a set for a 9.0.6 ITU surround setup.")

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a087008a18f1fc923c9652cb628eba0a2)create9point1point6()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::create9point1point6 | ( |  | ) |  | | static |

Creates a set for a 9.1.6 Atmos surround setup (left, right, centre, LFE, leftSurroundSide, rightSurroundSide, leftSurroundRear, rightSurroundRear, wideLeft, wideRight, topFrontLeft, topFrontRight, topSideLeft, topSideRight, topRearLeft, topRearRight).

Older versions of the VST3 SDK only supported ITU versions of the 9.0.4, 9.1.4, 9.0.6, and 9.1.6 layouts, which have the front-channel ordering "L Lc C Rc R". To maintain the correct relative channel ordering, JUCE would perform the following mapping: L -> wideLeft, Lc -> left, Rc -> right, R -> wideRight

The version of the VST3 SDK bundled with JUCE now supports Atmos versions of the above layouts, which have the front-channel ordering "Lw L C R Rw". This order matches the JUCE ordering, so no remapping is required.

[create9point0point4()](#adbed06e578f8d3212968a8e228e0e71a "Creates a set for a 9.0.4 Atmos surround setup (left, right, centre, leftSurroundSide,..."), [create9point1point4()](#a91fa87f58de711edabbfa5497459da8e "Creates a set for a 9.1.4 Atmos surround setup (left, right, centre, LFE, leftSurroundSide,..."), [create9point0point6()](#a5d58152c0510c40adcf19c1f5f776cd3 "Creates a set for a 9.0.6 Atmos surround setup (left, right, centre, LFE, leftSurroundSide,..."), and [create9point1point6()](#a087008a18f1fc923c9652cb628eba0a2 "Creates a set for a 9.1.6 Atmos surround setup (left, right, centre, LFE, leftSurroundSide,...") now correspond to the VST3 k90\_4\_W, k91\_4\_W, k90\_6\_W, and k91\_6\_W Atmos layouts respectively.

If you need to support the old ITU layouts, use [create9point0point4ITU()](#a822685effe885ff781140756063c8493 "Creates a set for a 9.0.4 ITU surround setup: left, right, centre, leftSurround, rightSurround,..."), [create9point1point4ITU()](#a49a37a8cf6aa9d607e8e250bcabbe670 "Creates a set for a 9.1.4 ITU surround setup."), [create9point0point6ITU()](#a5809f1b7293d49388447f98516e9ad31 "Creates a set for a 9.0.6 ITU surround setup."), and [create9point1point6ITU()](#a5328c62eae25948494aff03fc5b12ee3 "Creates a set for a 9.1.6 ITU surround setup.") instead.

Is equivalent to: k91\_6\_W (VST3), kAudioChannelLayoutTag\_Atmos\_9\_1\_6 (CoreAudio).

See also
:   [create9point1point6ITU()](#a5328c62eae25948494aff03fc5b12ee3 "Creates a set for a 9.1.6 ITU surround setup.")

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a822685effe885ff781140756063c8493)create9point0point4ITU()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::create9point0point4ITU | ( |  | ) |  | | static |

Creates a set for a 9.0.4 ITU surround setup: left, right, centre, leftSurround, rightSurround, leftCentre, rightCentre, leftSurroundSide, rightSurroundSide, topFrontLeft, topFrontRight, topRearLeft, topRearRight.

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a49a37a8cf6aa9d607e8e250bcabbe670)create9point1point4ITU()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::create9point1point4ITU | ( |  | ) |  | | static |

Creates a set for a 9.1.4 ITU surround setup.

left, right, centre, LFE, leftSurround, rightSurround, leftCentre, rightCentre, leftSurroundSide, rightSurroundSide, topFrontLeft, topFrontRight, topRearLeft, topRearRight

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a5809f1b7293d49388447f98516e9ad31)create9point0point6ITU()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::create9point0point6ITU | ( |  | ) |  | | static |

Creates a set for a 9.0.6 ITU surround setup.

left, right, centre, leftSurround, rightSurround, leftCentre, rightCentre, leftSurroundSide, rightSurroundSide, topFrontLeft, topFrontRight, topRearLeft, topRearRight, topSideLeft, topSideRight

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a5328c62eae25948494aff03fc5b12ee3)create9point1point6ITU()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::create9point1point6ITU | ( |  | ) |  | | static |

Creates a set for a 9.1.6 ITU surround setup.

left, right, centre, LFE, leftSurround, rightSurround, leftCentre, rightCentre, leftSurroundSide, rightSurroundSide, topFrontLeft, topFrontRight, topRearLeft, topRearRight, topSideLeft, topSideRight

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a0d3453b4dd565cbca47936bded8a4d58)quadraphonic()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::quadraphonic | ( |  | ) |  | | static |

Creates a set for quadraphonic surround setup (left, right, leftSurround, rightSurround).

Is equivalent to: k40Music (VST), AAX\_eStemFormat\_Quad (AAX), kAudioChannelLayoutTag\_Quadraphonic (CoreAudio)

This format is referred to as "Quadraphonic" in Logic Pro. This format is referred to as "Quadro" in Cubase. This format is referred to as "Quad" in Pro Tools.

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

Referenced by [juce::SpeakerMappings::channelSetToVstArrangementType()](structjuce_1_1SpeakerMappings.html#abeced4f91979519991378264d8a93559), and [juce::SpeakerMappings::vstArrangementTypeToChannelSet()](structjuce_1_1SpeakerMappings.html#a8f865e2e3947b6955f19adeeacdd908c).

## [◆](#a9aa4c2756749457c0a7e90c32cc0822f)pentagonal()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::pentagonal | ( |  | ) |  | | static |

Creates a set for pentagonal surround setup (left, right, centre, leftSurroundRear, rightSurroundRear).

Is equivalent to: n/a (VST), n/a (AAX), kAudioChannelLayoutTag\_Pentagonal (CoreAudio)

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a2f168163200ecb42575b40ad4f595314)hexagonal()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::hexagonal | ( |  | ) |  | | static |

Creates a set for hexagonal surround setup (left, right, leftSurroundRear, rightSurroundRear, centre, surroundCentre).

Is equivalent to: n/a (VST), n/a (AAX), kAudioChannelLayoutTag\_Hexagonal (CoreAudio)

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a71e0daa81658a79fa94750c43a60a7ca)octagonal()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::octagonal | ( |  | ) |  | | static |

Creates a set for octagonal surround setup (left, right, leftSurround, rightSurround, centre, centreSurround, wideLeft, wideRight).

Is equivalent to: n/a (VST), n/a (AAX), kAudioChannelLayoutTag\_Octagonal (CoreAudio)

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#acc38a4889b533f02569845d937bac4f1)ambisonic()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::ambisonic | ( | int | *order* = 1 | ) |  | | static |

Creates a set for ACN, SN3D normalised ambisonic surround setups with a given order.

Is equivalent to: kAmbiXXXOrderACN (VST), AAX\_eStemFormat\_Ambi\_XXX\_ACN (AAX), kAudioChannelLayoutTag\_HOA\_ACN\_SN3D (CoreAudio)

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a02197e6f777b6ea77074e090465cd5aa)getAmbisonicOrder()

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| int juce::AudioChannelSet::getAmbisonicOrder | ( |  | ) | const |

Returns the order of the ambisonic layout represented by this [AudioChannelSet](classjuce_1_1AudioChannelSet.html "Represents a set of audio channel types.").

If the [AudioChannelSet](classjuce_1_1AudioChannelSet.html "Represents a set of audio channel types.") is not an ambisonic layout, then this method will return -1.

## [◆](#a76d647bbb3eb350988323252e4ef0aba)discreteChannels()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::discreteChannels | ( | int | *numChannels* | ) |  | | static |

Creates a set of untyped discrete channels.

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

Referenced by [juce::SpeakerMappings::vstArrangementTypeToChannelSet()](structjuce_1_1SpeakerMappings.html#a8f865e2e3947b6955f19adeeacdd908c).

## [◆](#a6ddcd651e0330425500a04796c5fd848)canonicalChannelSet()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::canonicalChannelSet | ( | int | *numChannels* | ) |  | | static |

Create a canonical channel set for a given number of channels.

For example, numChannels = 1 will return mono, numChannels = 2 will return stereo, etc.

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a67f6d150cc8c30a63823b1b094a9c08c)namedChannelSet()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::namedChannelSet | ( | int | *numChannels* | ) |  | | static |

Create a channel set for a given number of channels which is non-discrete.

If numChannels is larger than the number of channels of the surround format with the maximum amount of channels (currently 7.1 Surround), then this function returns an empty set.

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#aabaf5f990d10cdd6b0f9c9ab650bdefe)channelSetsWithNumberOfChannels()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [Array](classjuce_1_1Array.html)< [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) > [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::channelSetsWithNumberOfChannels | ( | int | *numChannels* | ) |  | | static |

Return an array of channel sets which have a given number of channels.

References [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a47bc95af861c47858073c3b92687b5bd)getChannelTypeName()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [String](classjuce_1_1String.html) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::getChannelTypeName | ( | [ChannelType](#a7011c4aff026f4b48d1a545aebc03ac1) |  | ) |  | | static |

Returns the name of a given channel type.

For example, this method may return "Surround Left".

References [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a42bc771e97a088d921e12e34a4eecb78)getAbbreviatedChannelTypeName()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [String](classjuce_1_1String.html) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::getAbbreviatedChannelTypeName | ( | [ChannelType](#a7011c4aff026f4b48d1a545aebc03ac1) |  | ) |  | | static |

Returns the abbreviated name of a channel type.

For example, this method may return "Ls".

References [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a3cb8f70ee470da44d87b500d39d91024)getChannelTypeFromAbbreviation()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [ChannelType](#a7011c4aff026f4b48d1a545aebc03ac1) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::getChannelTypeFromAbbreviation | ( | const [String](classjuce_1_1String.html) & | *abbreviation* | ) |  | | static |

Returns the channel type from an abbreviated name.

References [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a7f1c1cc22416366080d2a134987836fa)addChannel()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::AudioChannelSet::addChannel | ( | [ChannelType](#a7011c4aff026f4b48d1a545aebc03ac1) | *newChannelType* | ) |  |

Adds a channel to the set.

Referenced by [juce::SpeakerMappings::vstArrangementTypeToChannelSet()](structjuce_1_1SpeakerMappings.html#a8f865e2e3947b6955f19adeeacdd908c).

## [◆](#a355708c5b6bb06e24d97a172102e9f71)removeChannel()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::AudioChannelSet::removeChannel | ( | [ChannelType](#a7011c4aff026f4b48d1a545aebc03ac1) | *newChannelType* | ) |  |

Removes a channel from the set.

## [◆](#a2d39f51ffbf2f5254334da58222e8634)size()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | int juce::AudioChannelSet::size | ( |  | ) | const | | noexcept |

Returns the number of channels in the set.

Referenced by [isDisabled()](#a5178d2124e4ddaec810c94e88c6c2998).

## [◆](#a5178d2124e4ddaec810c94e88c6c2998)isDisabled()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::AudioChannelSet::isDisabled | ( |  | ) | const | | inlinenoexcept |

Returns true if there are no channels in the set.

References [isDisabled()](#a5178d2124e4ddaec810c94e88c6c2998), and [size()](#a2d39f51ffbf2f5254334da58222e8634).

Referenced by [isDisabled()](#a5178d2124e4ddaec810c94e88c6c2998).

## [◆](#a1302a5b132ddc60d862ed05f9e7ee4c5)getChannelTypes()

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| [Array](classjuce_1_1Array.html)< [ChannelType](#a7011c4aff026f4b48d1a545aebc03ac1) > juce::AudioChannelSet::getChannelTypes | ( |  | ) | const |

Returns an array of all the types in this channel set.

## [◆](#ac0578787dbcfdfd409ea076eb1851d03)getTypeOfChannel()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [ChannelType](#a7011c4aff026f4b48d1a545aebc03ac1) juce::AudioChannelSet::getTypeOfChannel | ( | int | *channelIndex* | ) | const | | noexcept |

Returns the type of one of the channels in the set, by index.

## [◆](#ae85a9d85abe4de94c1b60ffd6acc1137)getChannelIndexForType()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | int juce::AudioChannelSet::getChannelIndexForType | ( | [ChannelType](#a7011c4aff026f4b48d1a545aebc03ac1) | *type* | ) | const | | noexcept |

Returns the index for a particular channel-type.

Will return -1 if the this set does not contain a channel of this type.

## [◆](#a9d61ed6666f80802ef33565f6506b0fb)getSpeakerArrangementAsString()

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| [String](classjuce_1_1String.html) juce::AudioChannelSet::getSpeakerArrangementAsString | ( |  | ) | const |

Returns a string containing a whitespace-separated list of speaker types corresponding to each channel.

For example in a 5.1 arrangement, the string may be "L R C Lfe Ls Rs". If the speaker arrangement is unknown, the returned string will be empty.

## [◆](#afd069065ffbf678848708d8662e5b910)fromAbbreviatedString()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) juce::AudioChannelSet::fromAbbreviatedString | ( | const [String](classjuce_1_1String.html) & | *set* | ) |  | | static |

Returns an [AudioChannelSet](classjuce_1_1AudioChannelSet.html "Represents a set of audio channel types.") from a string returned by getSpeakerArrangementAsString.

See also
:   [getSpeakerArrangementAsString](#a9d61ed6666f80802ef33565f6506b0fb "Returns a string containing a whitespace-separated list of speaker types corresponding to each channe...")

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f).

## [◆](#ae390bcbdcafc386349630270b8d99eac)getDescription()

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| [String](classjuce_1_1String.html) juce::AudioChannelSet::getDescription | ( |  | ) | const |

Returns the description of the current layout.

For example, this method may return "Quadraphonic". Note that the returned string may not be unique.

## [◆](#a2e6445610e38da4d31c3f5b242454cb6)isDiscreteLayout()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | bool juce::AudioChannelSet::isDiscreteLayout | ( |  | ) | const | | noexcept |

Returns if this is a channel layout made-up of discrete channels.

## [◆](#ac8da3e54fe6df03757450d196e75cec7)intersect()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | void juce::AudioChannelSet::intersect | ( | const [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) & | *other* | ) |  | | inline |

Intersect two channel layouts.

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f), and [intersect()](#ac8da3e54fe6df03757450d196e75cec7).

Referenced by [intersect()](#ac8da3e54fe6df03757450d196e75cec7).

## [◆](#a851d224405b737942ffb7ff10d54c163)channelSetWithChannels()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::channelSetWithChannels | ( | const [Array](classjuce_1_1Array.html)< [ChannelType](#a7011c4aff026f4b48d1a545aebc03ac1) > & |  | ) |  | | static |

Creates a channel set for a list of channel types.

This function will assert if you supply a duplicate channel.

Note that this method ignores the order in which the channels are given, i.e. two arrays with the same elements but in a different order will still result in the same channel set.

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#a03e6b51241cbf1963f1196272af6738b)fromWaveChannelMask()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58) juce::AudioChannelSet::fromWaveChannelMask | ( | [int32](namespacejuce.html#ab1a8c446c6e1cd3e4bd845b255c0eade) | *dwChannelMask* | ) |  | | static |

Create an [AudioChannelSet](classjuce_1_1AudioChannelSet.html "Represents a set of audio channel types.") from a WAVEFORMATEXTENSIBLE channelMask (typically used in .wav files).

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f), and [JUCE\_CALLTYPE](juce__PlatformDefs_8h.html#af0b3f78ca801d88a7912f4c6bbf50e58).

## [◆](#aee8c8233ea572c7a213b816c69532714)getWaveChannelMask()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [int32](namespacejuce.html#ab1a8c446c6e1cd3e4bd845b255c0eade) juce::AudioChannelSet::getWaveChannelMask | ( |  | ) | const | | noexcept |

Returns a WAVEFORMATEXTENSIBLE channelMask representation (typically used in .wav files) of the receiver.

Returns -1 if the receiver cannot be represented in a WAVEFORMATEXTENSIBLE channelMask representation.

## [◆](#ae5b94ad034d5a8a86ecf8a23295499e3)getAmbisonicOrderForNumChannels()

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | int juce::AudioChannelSet::getAmbisonicOrderForNumChannels | ( | int | *numChannels*, | |  |  | int | *maxOrderToCheck* = 7 ) | | static |

Returns the ambisonic order that includes exactly numChannels, or -1 if no supported ambisonic order contains exactly numChannels.

References [getAmbisonicOrderForNumChannels()](#ae5b94ad034d5a8a86ecf8a23295499e3).

Referenced by [getAmbisonicOrderForNumChannels()](#ae5b94ad034d5a8a86ecf8a23295499e3).

## [◆](#a36de55ae755b2e8bc43840059045362c)operator==()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | bool juce::AudioChannelSet::operator== | ( | const [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) & |  | ) | const | | noexcept |

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f).

## [◆](#a04c6c04dec47a1bc8412cffebe13231e)operator!=()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | bool juce::AudioChannelSet::operator!= | ( | const [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) & |  | ) | const | | noexcept |

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f).

## [◆](#a395e73e2897a3d8a022d16fb972b6a52)operator<()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | bool juce::AudioChannelSet::operator< | ( | const [AudioChannelSet](#a2f75add8eb88b23c6108e8020f6a440f) & |  | ) | const | | noexcept |

References [AudioChannelSet()](#a2f75add8eb88b23c6108e8020f6a440f).

### Purchase

[Get JUCE](https://juce.com/get-juce/)

### Discover

[What's New in JUCE](https://juce.com/juce/whats-new/)[Features](https://juce.com/juce/features/)

### Learn

[Documentaion](https://juce.com/learn/documentation/)[Tutorials](https://juce.com/learn/tutorials/)[Made with JUCE](https://juce.com/stories/)[Resources](https://juce.com/resources/)

### Support

[JUCE Forum](https://forum.juce.com/)[Newsletter](https://juce.com/newsletter)[Archive](https://juce.com/archive/)

### About

[Contact Us](https://juce.com/contact-us/)[JUCE Legal](https://juce.com/juce-legal/)[JUCE Licensing FAQ](https://juce.com/get-juce)

### Events

[Audio Developer Conference](https://audio.dev)

Â© Raw Material Software Limited