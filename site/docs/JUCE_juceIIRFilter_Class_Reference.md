- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [IIRFilter](classjuce_1_1IIRFilter.html)

[Public Member Functions](#pub-methods) |
[List of all members](classjuce_1_1IIRFilter-members.html)

juce::IIRFilter Class Reference

## Detailed Description

An IIR filter that can perform low, high, or band-pass filtering on an audio signal, and which attempts to implement basic thread-safety.

This class synchronises calls to some of its member functions, making it safe (although not necessarily real-time-safe) to reset the filter or apply new coefficients while the filter is processing on another thread. In most cases this style of internal locking should not be used, and you should attempt to provide thread-safety at a higher level in your program. If you can guarantee that calls to the filter will be synchronised externally, you could consider switching to [SingleThreadedIIRFilter](classjuce_1_1SingleThreadedIIRFilter.html "An IIR filter that can perform low, high, or band-pass filtering on an audio signal,...") instead.

See also
:   [SingleThreadedIIRFilter](classjuce_1_1SingleThreadedIIRFilter.html "An IIR filter that can perform low, high, or band-pass filtering on an audio signal,..."), IIRCoefficient, [IIRFilterAudioSource](classjuce_1_1IIRFilterAudioSource.html "An AudioSource that performs an IIR filter on another source.")

---

The documentation for this class was generated from the following file:

- juce\_audio\_basics/utilities/[juce\_IIRFilter.h](juce__audio__basics_2utilities_2juce__IIRFilter_8h.html)

Inheritance diagram for juce::IIRFilter:

&lt;p&gt;&lt;b&gt;This browser is not able to show SVG: try Firefox, Chrome, Safari, or Opera instead.&lt;/b&gt;&lt;/p&gt;

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [IIRFilterBase](#a0e1de128c001f9f84b6b9ad0acb9e3ac) () noexcept |
|  | Creates a filter. |
|  | [IIRFilterBase](#aefcf7830c4dcc16f7255e320068ad0c0) (const IIRFilterBase &) noexcept |
|  | Creates a copy of another filter. |
| Public Member Functions inherited from [juce::IIRFilterBase< SpinLock >](classjuce_1_1IIRFilterBase.html) | |
|  | [IIRFilterBase](classjuce_1_1IIRFilterBase.html#a0e1de128c001f9f84b6b9ad0acb9e3ac) () noexcept |
|  | Creates a filter. |
| void | [makeInactive](classjuce_1_1IIRFilterBase.html#a0f025a4e5adb864f8aae5251b2c807d8) () noexcept |
|  | Clears the filter so that any incoming data passes through unchanged. |
| void | [setCoefficients](classjuce_1_1IIRFilterBase.html#a2605d0f9bff7edbecda7a37deefe432a) (const [IIRCoefficients](classjuce_1_1IIRCoefficients.html) &newCoefficients) noexcept |
|  | Applies a set of coefficients to this filter. |
| [IIRCoefficients](classjuce_1_1IIRCoefficients.html) | [getCoefficients](classjuce_1_1IIRFilterBase.html#a75a37a892f2724681118bb55188d59c9) () const noexcept |
|  | Returns the coefficients that this filter is using. |
| void | [reset](classjuce_1_1IIRFilterBase.html#a2a6b268e1a58b45a998d2298876926c6) () noexcept |
|  | Resets the filter's processing pipeline, ready to start a new stream of data. |
| void | [processSamples](classjuce_1_1IIRFilterBase.html#ab2ae77e0ddb820f191706b402ddb5d42) (float \*samples, int numSamples) noexcept |
|  | Performs the filter operation on the given set of samples. |
| float | [processSingleSampleRaw](classjuce_1_1IIRFilterBase.html#a18182e3d8899f007294226c5281e2a7e) (float sample) noexcept |
|  | Processes a single sample, without any locking or checking. |

|  |  |
| --- | --- |
| Additional Inherited Members | |
| Protected Member Functions inherited from [juce::IIRFilterBase< SpinLock >](classjuce_1_1IIRFilterBase.html) | |
| [IIRFilter](classjuce_1_1IIRFilter.html) & | [operator=](classjuce_1_1IIRFilterBase.html#afa7a36d5e6f0ff789daf49dc250b5446) (const [IIRFilter](classjuce_1_1IIRFilter.html) &)=delete |
| Protected Attributes inherited from [juce::IIRFilterBase< SpinLock >](classjuce_1_1IIRFilterBase.html) | |
| [SpinLock](classjuce_1_1SpinLock.html) | [processLock](classjuce_1_1IIRFilterBase.html#a09c525227c011ee4b6dc68321c3fa18b) |
| [IIRCoefficients](classjuce_1_1IIRCoefficients.html) | [coefficients](classjuce_1_1IIRFilterBase.html#ae19312df359a4f34017f342e7920a639) |
| float | [v1](classjuce_1_1IIRFilterBase.html#a267b978768b381ddcc957485ac9669a0) |
| float | [v2](classjuce_1_1IIRFilterBase.html#a40251106d72782bc3c73fa354c2e17be) |
| bool | [active](classjuce_1_1IIRFilterBase.html#a75e3d7ea0362a84ae1e35f04b1d7a1ce) |

## Member Functions

## [◆](#a0e1de128c001f9f84b6b9ad0acb9e3ac)IIRFilterBase() [1/2]

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [juce::IIRFilterBase](classjuce_1_1IIRFilterBase.html)< Mutex >::IIRFilterBase | ( |  | ) |  | | noexcept |

Creates a filter.

Initially the filter is inactive, so will have no effect on samples that you process with it. Use the [setCoefficients()](classjuce_1_1IIRFilterBase.html#a2605d0f9bff7edbecda7a37deefe432a) method to turn it into the type of filter needed.

## [◆](#aefcf7830c4dcc16f7255e320068ad0c0)IIRFilterBase() [2/2]

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [juce::IIRFilterBase](classjuce_1_1IIRFilterBase.html)< Mutex >::IIRFilterBase | ( | const IIRFilterBase & |  | ) |  | | noexcept |

Creates a copy of another filter.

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