- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [GenericInterpolator](classjuce_1_1GenericInterpolator.html)

[Public Member Functions](#pub-methods) |
[Static Public Member Functions](#pub-static-methods) |
[List of all members](classjuce_1_1GenericInterpolator-members.html)

juce::GenericInterpolator< InterpolatorTraits, memorySize > Class Template Reference

## Detailed Description

template<class InterpolatorTraits, int memorySize>  
class juce::GenericInterpolator< InterpolatorTraits, memorySize >

An interpolator base class for resampling streams of floats.

Note that the resamplers are stateful, so when there's a break in the continuity of the input stream you're feeding it, you should call [reset()](#abeea377c339f9afb868fcad7bfbfc332 "Resets the state of the interpolator.") before feeding it any new data. And like with any other stateful filter, if you're resampling multiple channels, make sure each one uses its own interpolator object.

See also
:   [LagrangeInterpolator](namespacejuce.html#a6693e6b8df635d6c6bd8d7bf3ccc72a3 "An interpolator for resampling a stream of floats using 4-point lagrange interpolation."), [CatmullRomInterpolator](namespacejuce.html#af50be3beb912ba5d4a4dc9b02a0845f0 "An interpolator for resampling a stream of floats using Catmull-Rom interpolation."), [WindowedSincInterpolator](namespacejuce.html#ae1f9c24a2aaf1f80e2cc3f496e44d7f5 "An interpolator for resampling a stream of floats using high order windowed (hann) sinc interpolation..."), [LinearInterpolator](namespacejuce.html#aaf377930f58a776a6fa0cd67faadc768 "An interpolator for resampling a stream of floats using linear interpolation."), [ZeroOrderHoldInterpolator](namespacejuce.html#a6dceea50807d553c1d057ea51c2b0a7c "An interpolator for resampling a stream of floats using zero order hold interpolation.")

---

The documentation for this class was generated from the following file:

- juce\_audio\_basics/utilities/[juce\_GenericInterpolator.h](juce__GenericInterpolator_8h.html)

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [GenericInterpolator](#a8c07a14c83af6374927d234f3440cb45) () noexcept |
|  | [GenericInterpolator](#a44c4b364bfd251e47f4c84fa2829607c) (GenericInterpolator &&) noexcept=default |
| [GenericInterpolator](#a8c07a14c83af6374927d234f3440cb45) & | [operator=](#a1a22f151a0a035c811dcce25cf63e3f7) ([GenericInterpolator](#a8c07a14c83af6374927d234f3440cb45) &&) noexcept=default |
| void | [reset](#abeea377c339f9afb868fcad7bfbfc332) () noexcept |
|  | Resets the state of the interpolator. |
| int | [process](#a17b3eabbf974e11d387a21cda7c33046) (double speedRatio, const float \*inputSamples, float \*outputSamples, int numOutputSamplesToProduce) noexcept |
|  | Resamples a stream of samples. |
| int | [process](#a10847c9d1adc6f1df9a8e0668306d0c3) (double speedRatio, const float \*inputSamples, float \*outputSamples, int numOutputSamplesToProduce, int numInputSamplesAvailable, int wrapAround) noexcept |
|  | Resamples a stream of samples. |
| int | [processAdding](#accebf650e49ea98c9da34daabb63a6f9) (double speedRatio, const float \*inputSamples, float \*outputSamples, int numOutputSamplesToProduce, float gain) noexcept |
|  | Resamples a stream of samples, adding the results to the output data with a gain. |
| int | [processAdding](#a55caa6164c162e6e949c9fa860cad1af) (double speedRatio, const float \*inputSamples, float \*outputSamples, int numOutputSamplesToProduce, int numInputSamplesAvailable, int wrapAround, float gain) noexcept |
|  | Resamples a stream of samples, adding the results to the output data with a gain. |

|  |  |
| --- | --- |
| Static Public Member Functions | |
| static constexpr float | [getBaseLatency](#af8bbb8c9d05434724ac94de9c4e08b02) () noexcept |
|  | Returns the latency of the interpolation algorithm in isolation. |

## Constructors and Destructors

## [◆](#a8c07a14c83af6374927d234f3440cb45)GenericInterpolator() [1/2]

template<class InterpolatorTraits, int memorySize>

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | [juce::GenericInterpolator](classjuce_1_1GenericInterpolator.html)< InterpolatorTraits, memorySize >::GenericInterpolator | ( |  | ) |  | | inlinenoexcept |

## [◆](#a44c4b364bfd251e47f4c84fa2829607c)GenericInterpolator() [2/2]

template<class InterpolatorTraits, int memorySize>

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [juce::GenericInterpolator](classjuce_1_1GenericInterpolator.html)< InterpolatorTraits, memorySize >::GenericInterpolator | ( | GenericInterpolator< InterpolatorTraits, memorySize > && |  | ) |  | | defaultnoexcept |

## Member Functions

## [◆](#a1a22f151a0a035c811dcce25cf63e3f7)operator=()

template<class InterpolatorTraits, int memorySize>

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [GenericInterpolator](#a8c07a14c83af6374927d234f3440cb45) & [juce::GenericInterpolator](classjuce_1_1GenericInterpolator.html)< InterpolatorTraits, memorySize >::operator= | ( | [GenericInterpolator](#a8c07a14c83af6374927d234f3440cb45)< InterpolatorTraits, memorySize > && |  | ) |  | | defaultnoexcept |

## [◆](#af8bbb8c9d05434724ac94de9c4e08b02)getBaseLatency()

template<class InterpolatorTraits, int memorySize>

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | constexpr float [juce::GenericInterpolator](classjuce_1_1GenericInterpolator.html)< InterpolatorTraits, memorySize >::getBaseLatency | ( |  | ) |  | | inlinestaticconstexprnoexcept |

Returns the latency of the interpolation algorithm in isolation.

In the context of resampling the total latency of a process using the interpolator is the base latency divided by the speed ratio.

## [◆](#abeea377c339f9afb868fcad7bfbfc332)reset()

template<class InterpolatorTraits, int memorySize>

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | void [juce::GenericInterpolator](classjuce_1_1GenericInterpolator.html)< InterpolatorTraits, memorySize >::reset | ( |  | ) |  | | inlinenoexcept |

Resets the state of the interpolator.

Call this when there's a break in the continuity of the input data stream.

## [◆](#a17b3eabbf974e11d387a21cda7c33046)process() [1/2]

template<class InterpolatorTraits, int memorySize>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | int [juce::GenericInterpolator](classjuce_1_1GenericInterpolator.html)< InterpolatorTraits, memorySize >::process | ( | double | *speedRatio*, | |  |  | const float \* | *inputSamples*, | |  |  | float \* | *outputSamples*, | |  |  | int | *numOutputSamplesToProduce* ) | | inlinenoexcept |

Resamples a stream of samples.

Parameters
:   |  |  |
    | --- | --- |
    | speedRatio | the number of input samples to use for each output sample |
    | inputSamples | the source data to read from. This must contain at least (speedRatio \* numOutputSamplesToProduce) samples. |
    | outputSamples | the buffer to write the results into |
    | numOutputSamplesToProduce | the number of output samples that should be created |

Returns
:   the actual number of input samples that were used

## [◆](#a10847c9d1adc6f1df9a8e0668306d0c3)process() [2/2]

template<class InterpolatorTraits, int memorySize>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | int [juce::GenericInterpolator](classjuce_1_1GenericInterpolator.html)< InterpolatorTraits, memorySize >::process | ( | double | *speedRatio*, | |  |  | const float \* | *inputSamples*, | |  |  | float \* | *outputSamples*, | |  |  | int | *numOutputSamplesToProduce*, | |  |  | int | *numInputSamplesAvailable*, | |  |  | int | *wrapAround* ) | | inlinenoexcept |

Resamples a stream of samples.

Parameters
:   |  |  |
    | --- | --- |
    | speedRatio | the number of input samples to use for each output sample |
    | inputSamples | the source data to read from. This must contain at least (speedRatio \* numOutputSamplesToProduce) samples. |
    | outputSamples | the buffer to write the results into |
    | numOutputSamplesToProduce | the number of output samples that should be created |
    | numInputSamplesAvailable | the number of available input samples. If it needs more samples than available, it either wraps back for wrapAround samples, or it feeds zeroes |
    | wrapAround | if the stream exceeds available samples, it wraps back for wrapAround samples. If wrapAround is set to 0, it will feed zeroes. |

Returns
:   the actual number of input samples that were used

## [◆](#accebf650e49ea98c9da34daabb63a6f9)processAdding() [1/2]

template<class InterpolatorTraits, int memorySize>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | int [juce::GenericInterpolator](classjuce_1_1GenericInterpolator.html)< InterpolatorTraits, memorySize >::processAdding | ( | double | *speedRatio*, | |  |  | const float \* | *inputSamples*, | |  |  | float \* | *outputSamples*, | |  |  | int | *numOutputSamplesToProduce*, | |  |  | float | *gain* ) | | inlinenoexcept |

Resamples a stream of samples, adding the results to the output data with a gain.

Parameters
:   |  |  |
    | --- | --- |
    | speedRatio | the number of input samples to use for each output sample |
    | inputSamples | the source data to read from. This must contain at least (speedRatio \* numOutputSamplesToProduce) samples. |
    | outputSamples | the buffer to write the results to - the result values will be added to any pre-existing data in this buffer after being multiplied by the gain factor |
    | numOutputSamplesToProduce | the number of output samples that should be created |
    | gain | a gain factor to multiply the resulting samples by before adding them to the destination buffer |

Returns
:   the actual number of input samples that were used

## [◆](#a55caa6164c162e6e949c9fa860cad1af)processAdding() [2/2]

template<class InterpolatorTraits, int memorySize>

|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  | | --- | --- | --- | --- | | int [juce::GenericInterpolator](classjuce_1_1GenericInterpolator.html)< InterpolatorTraits, memorySize >::processAdding | ( | double | *speedRatio*, | |  |  | const float \* | *inputSamples*, | |  |  | float \* | *outputSamples*, | |  |  | int | *numOutputSamplesToProduce*, | |  |  | int | *numInputSamplesAvailable*, | |  |  | int | *wrapAround*, | |  |  | float | *gain* ) | | inlinenoexcept |

Resamples a stream of samples, adding the results to the output data with a gain.

Parameters
:   |  |  |
    | --- | --- |
    | speedRatio | the number of input samples to use for each output sample |
    | inputSamples | the source data to read from. This must contain at least (speedRatio \* numOutputSamplesToProduce) samples. |
    | outputSamples | the buffer to write the results to - the result values will be added to any pre-existing data in this buffer after being multiplied by the gain factor |
    | numOutputSamplesToProduce | the number of output samples that should be created |
    | numInputSamplesAvailable | the number of available input samples. If it needs more samples than available, it either wraps back for wrapAround samples, or it feeds zeroes |
    | wrapAround | if the stream exceeds available samples, it wraps back for wrapAround samples. If wrapAround is set to 0, it will feed zeroes. |
    | gain | a gain factor to multiply the resulting samples by before adding them to the destination buffer |

Returns
:   the actual number of input samples that were used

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