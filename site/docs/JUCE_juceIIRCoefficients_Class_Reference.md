- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [IIRCoefficients](classjuce_1_1IIRCoefficients.html)

[Public Member Functions](#pub-methods) |
[Static Public Member Functions](#pub-static-methods) |
[Public Attributes](#pub-attribs) |
[List of all members](classjuce_1_1IIRCoefficients-members.html)

juce::IIRCoefficients Class Reference

## Detailed Description

A set of coefficients for use in an [IIRFilter](classjuce_1_1IIRFilter.html "An IIR filter that can perform low, high, or band-pass filtering on an audio signal,...") object.

See also
:   [IIRFilter](classjuce_1_1IIRFilter.html "An IIR filter that can perform low, high, or band-pass filtering on an audio signal,...")

---

The documentation for this class was generated from the following file:

- juce\_audio\_basics/utilities/[juce\_IIRFilter.h](juce__audio__basics_2utilities_2juce__IIRFilter_8h.html)

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [IIRCoefficients](#a307af61e259b32e47d76f345ab3ed98b) () noexcept |
|  | Creates a null set of coefficients (which will produce silence). |
|  | [IIRCoefficients](#a51b02e663afb5ee0faa1ad005c695446) (double c1, double c2, double c3, double c4, double c5, double c6) noexcept |
|  | Directly constructs an object from the raw coefficients. |
|  | [IIRCoefficients](#a75b79549a0f516e54f74190a0b2536fd) (const IIRCoefficients &) noexcept |
|  | Creates a copy of another filter. |
| [IIRCoefficients](#a307af61e259b32e47d76f345ab3ed98b) & | [operator=](#a293f13f8e653a57db6cf83199802e7ba) (const [IIRCoefficients](#a307af61e259b32e47d76f345ab3ed98b) &) noexcept |
|  | Creates a copy of another filter. |
|  | [~IIRCoefficients](#a78aa55a656686eb4809006a680b90b1a) () noexcept |
|  | Destructor. |

|  |  |
| --- | --- |
| Static Public Member Functions | |
| static [IIRCoefficients](#a307af61e259b32e47d76f345ab3ed98b) | [makeLowPass](#ae43c4616e99ac2d9f84934ccc7bb8f13) (double sampleRate, double frequency) noexcept |
|  | Returns the coefficients for a low-pass filter. |
| static [IIRCoefficients](#a307af61e259b32e47d76f345ab3ed98b) | [makeLowPass](#aceb9cf414997aebf3a9d53a6802accdb) (double sampleRate, double frequency, double Q) noexcept |
|  | Returns the coefficients for a low-pass filter with variable Q. |
| static [IIRCoefficients](#a307af61e259b32e47d76f345ab3ed98b) | [makeHighPass](#a4220d5d982c46f2e61f8b59f468e7390) (double sampleRate, double frequency) noexcept |
|  | Returns the coefficients for a high-pass filter. |
| static [IIRCoefficients](#a307af61e259b32e47d76f345ab3ed98b) | [makeHighPass](#afa420f378fb8712f4da98de82c8252b3) (double sampleRate, double frequency, double Q) noexcept |
|  | Returns the coefficients for a high-pass filter with variable Q. |
| static [IIRCoefficients](#a307af61e259b32e47d76f345ab3ed98b) | [makeBandPass](#a93ed69fec0d1c9181d2d694f6864ccfa) (double sampleRate, double frequency) noexcept |
|  | Returns the coefficients for a band-pass filter. |
| static [IIRCoefficients](#a307af61e259b32e47d76f345ab3ed98b) | [makeBandPass](#a9cd431d76e132ce25f97929b17387867) (double sampleRate, double frequency, double Q) noexcept |
|  | Returns the coefficients for a band-pass filter with variable Q. |
| static [IIRCoefficients](#a307af61e259b32e47d76f345ab3ed98b) | [makeNotchFilter](#ac32288fad4dfc0205e1175f75f5b276a) (double sampleRate, double frequency) noexcept |
|  | Returns the coefficients for a notch filter. |
| static [IIRCoefficients](#a307af61e259b32e47d76f345ab3ed98b) | [makeNotchFilter](#a886dd8a1d4add9af6d49e77a3f554555) (double sampleRate, double frequency, double Q) noexcept |
|  | Returns the coefficients for a notch filter with variable Q. |
| static [IIRCoefficients](#a307af61e259b32e47d76f345ab3ed98b) | [makeAllPass](#a5063e472ab6ea53593424a97a3c85ceb) (double sampleRate, double frequency) noexcept |
|  | Returns the coefficients for an all-pass filter. |
| static [IIRCoefficients](#a307af61e259b32e47d76f345ab3ed98b) | [makeAllPass](#ab95184b317ec2b2114ac79b788d6fc3a) (double sampleRate, double frequency, double Q) noexcept |
|  | Returns the coefficients for an all-pass filter with variable Q. |
| static [IIRCoefficients](#a307af61e259b32e47d76f345ab3ed98b) | [makeLowShelf](#a02cfadffe3debc0e27db54249372bc06) (double sampleRate, double cutOffFrequency, double Q, float gainFactor) noexcept |
|  | Returns the coefficients for a low-pass shelf filter with variable Q and gain. |
| static [IIRCoefficients](#a307af61e259b32e47d76f345ab3ed98b) | [makeHighShelf](#a9f6afd792f8b0d889eee3ce64552c051) (double sampleRate, double cutOffFrequency, double Q, float gainFactor) noexcept |
|  | Returns the coefficients for a high-pass shelf filter with variable Q and gain. |
| static [IIRCoefficients](#a307af61e259b32e47d76f345ab3ed98b) | [makePeakFilter](#acbcab0fbe2dea6d4cd95097b4d5f5a27) (double sampleRate, double centreFrequency, double Q, float gainFactor) noexcept |
|  | Returns the coefficients for a peak filter centred around a given frequency, with a variable Q and gain. |

|  |  |
| --- | --- |
| Public Attributes | |
| float | [coefficients](#a2fb0d935a2eca3302963b2eddbd49443) [5] |
|  | The raw coefficients. |

## Constructors and Destructors

## [◆](#a307af61e259b32e47d76f345ab3ed98b)IIRCoefficients() [1/3]

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | juce::IIRCoefficients::IIRCoefficients | ( |  | ) |  | | noexcept |

Creates a null set of coefficients (which will produce silence).

Referenced by [IIRCoefficients()](#a75b79549a0f516e54f74190a0b2536fd), [IIRCoefficients()](#a51b02e663afb5ee0faa1ad005c695446), [makeAllPass()](#a5063e472ab6ea53593424a97a3c85ceb), [makeAllPass()](#ab95184b317ec2b2114ac79b788d6fc3a), [makeBandPass()](#a93ed69fec0d1c9181d2d694f6864ccfa), [makeBandPass()](#a9cd431d76e132ce25f97929b17387867), [makeHighPass()](#a4220d5d982c46f2e61f8b59f468e7390), [makeHighPass()](#afa420f378fb8712f4da98de82c8252b3), [makeHighShelf()](#a9f6afd792f8b0d889eee3ce64552c051), [makeLowPass()](#ae43c4616e99ac2d9f84934ccc7bb8f13), [makeLowPass()](#aceb9cf414997aebf3a9d53a6802accdb), [makeLowShelf()](#a02cfadffe3debc0e27db54249372bc06), [makeNotchFilter()](#ac32288fad4dfc0205e1175f75f5b276a), [makeNotchFilter()](#a886dd8a1d4add9af6d49e77a3f554555), [makePeakFilter()](#acbcab0fbe2dea6d4cd95097b4d5f5a27), [operator=()](#a293f13f8e653a57db6cf83199802e7ba), and [~IIRCoefficients()](#a78aa55a656686eb4809006a680b90b1a).

## [◆](#a51b02e663afb5ee0faa1ad005c695446)IIRCoefficients() [2/3]

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | juce::IIRCoefficients::IIRCoefficients | ( | double | *c1*, | |  |  | double | *c2*, | |  |  | double | *c3*, | |  |  | double | *c4*, | |  |  | double | *c5*, | |  |  | double | *c6* ) | | noexcept |

Directly constructs an object from the raw coefficients.

Most people will want to use the static methods instead of this, but the constructor is public to allow tinkerers to create their own custom filters!

References [IIRCoefficients()](#a307af61e259b32e47d76f345ab3ed98b).

## [◆](#a75b79549a0f516e54f74190a0b2536fd)IIRCoefficients() [3/3]

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | juce::IIRCoefficients::IIRCoefficients | ( | const IIRCoefficients & |  | ) |  | | noexcept |

Creates a copy of another filter.

References [IIRCoefficients()](#a307af61e259b32e47d76f345ab3ed98b).

## [◆](#a78aa55a656686eb4809006a680b90b1a)~IIRCoefficients()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | juce::IIRCoefficients::~IIRCoefficients | ( |  | ) |  | | noexcept |

Destructor.

References [IIRCoefficients()](#a307af61e259b32e47d76f345ab3ed98b).

## Member Functions

## [◆](#a293f13f8e653a57db6cf83199802e7ba)operator=()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [IIRCoefficients](#a307af61e259b32e47d76f345ab3ed98b) & juce::IIRCoefficients::operator= | ( | const [IIRCoefficients](#a307af61e259b32e47d76f345ab3ed98b) & |  | ) |  | | noexcept |

Creates a copy of another filter.

References [IIRCoefficients()](#a307af61e259b32e47d76f345ab3ed98b).

## [◆](#ae43c4616e99ac2d9f84934ccc7bb8f13)makeLowPass() [1/2]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [IIRCoefficients](#a307af61e259b32e47d76f345ab3ed98b) juce::IIRCoefficients::makeLowPass | ( | double | *sampleRate*, | |  |  | double | *frequency* ) | | staticnoexcept |

Returns the coefficients for a low-pass filter.

References [IIRCoefficients()](#a307af61e259b32e47d76f345ab3ed98b), and [makeLowPass()](#ae43c4616e99ac2d9f84934ccc7bb8f13).

Referenced by [makeLowPass()](#ae43c4616e99ac2d9f84934ccc7bb8f13), and [makeLowPass()](#aceb9cf414997aebf3a9d53a6802accdb).

## [◆](#aceb9cf414997aebf3a9d53a6802accdb)makeLowPass() [2/2]

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [IIRCoefficients](#a307af61e259b32e47d76f345ab3ed98b) juce::IIRCoefficients::makeLowPass | ( | double | *sampleRate*, | |  |  | double | *frequency*, | |  |  | double | *Q* ) | | staticnoexcept |

Returns the coefficients for a low-pass filter with variable Q.

References [IIRCoefficients()](#a307af61e259b32e47d76f345ab3ed98b), and [makeLowPass()](#ae43c4616e99ac2d9f84934ccc7bb8f13).

## [◆](#a4220d5d982c46f2e61f8b59f468e7390)makeHighPass() [1/2]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [IIRCoefficients](#a307af61e259b32e47d76f345ab3ed98b) juce::IIRCoefficients::makeHighPass | ( | double | *sampleRate*, | |  |  | double | *frequency* ) | | staticnoexcept |

Returns the coefficients for a high-pass filter.

References [IIRCoefficients()](#a307af61e259b32e47d76f345ab3ed98b), and [makeHighPass()](#a4220d5d982c46f2e61f8b59f468e7390).

Referenced by [makeHighPass()](#a4220d5d982c46f2e61f8b59f468e7390), and [makeHighPass()](#afa420f378fb8712f4da98de82c8252b3).

## [◆](#afa420f378fb8712f4da98de82c8252b3)makeHighPass() [2/2]

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [IIRCoefficients](#a307af61e259b32e47d76f345ab3ed98b) juce::IIRCoefficients::makeHighPass | ( | double | *sampleRate*, | |  |  | double | *frequency*, | |  |  | double | *Q* ) | | staticnoexcept |

Returns the coefficients for a high-pass filter with variable Q.

References [IIRCoefficients()](#a307af61e259b32e47d76f345ab3ed98b), and [makeHighPass()](#a4220d5d982c46f2e61f8b59f468e7390).

## [◆](#a93ed69fec0d1c9181d2d694f6864ccfa)makeBandPass() [1/2]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [IIRCoefficients](#a307af61e259b32e47d76f345ab3ed98b) juce::IIRCoefficients::makeBandPass | ( | double | *sampleRate*, | |  |  | double | *frequency* ) | | staticnoexcept |

Returns the coefficients for a band-pass filter.

References [IIRCoefficients()](#a307af61e259b32e47d76f345ab3ed98b), and [makeBandPass()](#a93ed69fec0d1c9181d2d694f6864ccfa).

Referenced by [makeBandPass()](#a93ed69fec0d1c9181d2d694f6864ccfa), and [makeBandPass()](#a9cd431d76e132ce25f97929b17387867).

## [◆](#a9cd431d76e132ce25f97929b17387867)makeBandPass() [2/2]

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [IIRCoefficients](#a307af61e259b32e47d76f345ab3ed98b) juce::IIRCoefficients::makeBandPass | ( | double | *sampleRate*, | |  |  | double | *frequency*, | |  |  | double | *Q* ) | | staticnoexcept |

Returns the coefficients for a band-pass filter with variable Q.

References [IIRCoefficients()](#a307af61e259b32e47d76f345ab3ed98b), and [makeBandPass()](#a93ed69fec0d1c9181d2d694f6864ccfa).

## [◆](#ac32288fad4dfc0205e1175f75f5b276a)makeNotchFilter() [1/2]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [IIRCoefficients](#a307af61e259b32e47d76f345ab3ed98b) juce::IIRCoefficients::makeNotchFilter | ( | double | *sampleRate*, | |  |  | double | *frequency* ) | | staticnoexcept |

Returns the coefficients for a notch filter.

References [IIRCoefficients()](#a307af61e259b32e47d76f345ab3ed98b), and [makeNotchFilter()](#ac32288fad4dfc0205e1175f75f5b276a).

Referenced by [makeNotchFilter()](#ac32288fad4dfc0205e1175f75f5b276a), and [makeNotchFilter()](#a886dd8a1d4add9af6d49e77a3f554555).

## [◆](#a886dd8a1d4add9af6d49e77a3f554555)makeNotchFilter() [2/2]

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [IIRCoefficients](#a307af61e259b32e47d76f345ab3ed98b) juce::IIRCoefficients::makeNotchFilter | ( | double | *sampleRate*, | |  |  | double | *frequency*, | |  |  | double | *Q* ) | | staticnoexcept |

Returns the coefficients for a notch filter with variable Q.

References [IIRCoefficients()](#a307af61e259b32e47d76f345ab3ed98b), and [makeNotchFilter()](#ac32288fad4dfc0205e1175f75f5b276a).

## [◆](#a5063e472ab6ea53593424a97a3c85ceb)makeAllPass() [1/2]

|  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [IIRCoefficients](#a307af61e259b32e47d76f345ab3ed98b) juce::IIRCoefficients::makeAllPass | ( | double | *sampleRate*, | |  |  | double | *frequency* ) | | staticnoexcept |

Returns the coefficients for an all-pass filter.

References [IIRCoefficients()](#a307af61e259b32e47d76f345ab3ed98b), and [makeAllPass()](#a5063e472ab6ea53593424a97a3c85ceb).

Referenced by [makeAllPass()](#a5063e472ab6ea53593424a97a3c85ceb), and [makeAllPass()](#ab95184b317ec2b2114ac79b788d6fc3a).

## [◆](#ab95184b317ec2b2114ac79b788d6fc3a)makeAllPass() [2/2]

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [IIRCoefficients](#a307af61e259b32e47d76f345ab3ed98b) juce::IIRCoefficients::makeAllPass | ( | double | *sampleRate*, | |  |  | double | *frequency*, | |  |  | double | *Q* ) | | staticnoexcept |

Returns the coefficients for an all-pass filter with variable Q.

References [IIRCoefficients()](#a307af61e259b32e47d76f345ab3ed98b), and [makeAllPass()](#a5063e472ab6ea53593424a97a3c85ceb).

## [◆](#a02cfadffe3debc0e27db54249372bc06)makeLowShelf()

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [IIRCoefficients](#a307af61e259b32e47d76f345ab3ed98b) juce::IIRCoefficients::makeLowShelf | ( | double | *sampleRate*, | |  |  | double | *cutOffFrequency*, | |  |  | double | *Q*, | |  |  | float | *gainFactor* ) | | staticnoexcept |

Returns the coefficients for a low-pass shelf filter with variable Q and gain.

The gain is a scale factor that the low frequencies are multiplied by, so values greater than 1.0 will boost the low frequencies, values less than 1.0 will attenuate them.

References [IIRCoefficients()](#a307af61e259b32e47d76f345ab3ed98b), and [makeLowShelf()](#a02cfadffe3debc0e27db54249372bc06).

Referenced by [makeLowShelf()](#a02cfadffe3debc0e27db54249372bc06).

## [◆](#a9f6afd792f8b0d889eee3ce64552c051)makeHighShelf()

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [IIRCoefficients](#a307af61e259b32e47d76f345ab3ed98b) juce::IIRCoefficients::makeHighShelf | ( | double | *sampleRate*, | |  |  | double | *cutOffFrequency*, | |  |  | double | *Q*, | |  |  | float | *gainFactor* ) | | staticnoexcept |

Returns the coefficients for a high-pass shelf filter with variable Q and gain.

The gain is a scale factor that the high frequencies are multiplied by, so values greater than 1.0 will boost the high frequencies, values less than 1.0 will attenuate them.

References [IIRCoefficients()](#a307af61e259b32e47d76f345ab3ed98b), and [makeHighShelf()](#a9f6afd792f8b0d889eee3ce64552c051).

Referenced by [makeHighShelf()](#a9f6afd792f8b0d889eee3ce64552c051).

## [◆](#acbcab0fbe2dea6d4cd95097b4d5f5a27)makePeakFilter()

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | [IIRCoefficients](#a307af61e259b32e47d76f345ab3ed98b) juce::IIRCoefficients::makePeakFilter | ( | double | *sampleRate*, | |  |  | double | *centreFrequency*, | |  |  | double | *Q*, | |  |  | float | *gainFactor* ) | | staticnoexcept |

Returns the coefficients for a peak filter centred around a given frequency, with a variable Q and gain.

The gain is a scale factor that the centre frequencies are multiplied by, so values greater than 1.0 will boost the centre frequencies, values less than 1.0 will attenuate them.

References [IIRCoefficients()](#a307af61e259b32e47d76f345ab3ed98b), and [makePeakFilter()](#acbcab0fbe2dea6d4cd95097b4d5f5a27).

Referenced by [makePeakFilter()](#acbcab0fbe2dea6d4cd95097b4d5f5a27).

## Member Data Documentation

## [◆](#a2fb0d935a2eca3302963b2eddbd49443)coefficients

|  |
| --- |
| float juce::IIRCoefficients::coefficients[5] |

The raw coefficients.

You should leave these numbers alone unless you really know what you're doing.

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