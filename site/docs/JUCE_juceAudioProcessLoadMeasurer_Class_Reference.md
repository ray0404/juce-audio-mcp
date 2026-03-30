- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [AudioProcessLoadMeasurer](classjuce_1_1AudioProcessLoadMeasurer.html)

[Classes](#nested-classes) |
[Public Member Functions](#pub-methods) |
[List of all members](classjuce_1_1AudioProcessLoadMeasurer-members.html)

juce::AudioProcessLoadMeasurer Class Reference

## Detailed Description

Maintains an ongoing measurement of the proportion of time which is being spent inside an audio callback.

---

The documentation for this class was generated from the following file:

- juce\_audio\_basics/buffers/[juce\_AudioProcessLoadMeasurer.h](juce__AudioProcessLoadMeasurer_8h.html)

|  |  |
| --- | --- |
| Classes | |
| struct | [ScopedTimer](structjuce_1_1AudioProcessLoadMeasurer_1_1ScopedTimer.html) |
|  | This class measures the time between its construction and destruction and adds it to an [AudioProcessLoadMeasurer](classjuce_1_1AudioProcessLoadMeasurer.html "Maintains an ongoing measurement of the proportion of time which is being spent inside an audio callb..."). [More...](structjuce_1_1AudioProcessLoadMeasurer_1_1ScopedTimer.html#details) |

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [AudioProcessLoadMeasurer](#a5451d487c21b9b97b518589d937e6775) () |
|  | [~AudioProcessLoadMeasurer](#a0e9d2e2be5168a8ce8438dd82b4a2efc) () |
|  | Destructor. |
| void | [reset](#ad70d203df4615d5f95ec0f9defae4509) () |
|  | Resets the state. |
| void | [reset](#ad9565502ab5af261a272e086e273d74b) (double sampleRate, int blockSize) |
|  | Resets the counter, in preparation for use with the given sample rate and block size. |
| double | [getLoadAsProportion](#ae80e41d40046352ee6924560af77c35c) () const |
|  | Returns the current load as a proportion 0 to 1.0. |
| double | [getLoadAsPercentage](#a2a9a340b4255a16b443070330b3ec3f3) () const |
|  | Returns the current load as a percentage 0 to 100.0. |
| int | [getXRunCount](#a88d9677c944f15469d0ac25be0389df2) () const |
|  | Returns the number of over- (or under-) runs recorded since the state was reset. |
| void | [registerBlockRenderTime](#a4b5e7a6a434d59ed9b139ec362ff4b6c) (double millisecondsTaken) |
|  | Can be called manually to add the time of a callback to the stats. |
| void | [registerRenderTime](#a60a7b9119ebb1c469f6d5d9fca8a932f) (double millisecondsTaken, int numSamples) |
|  | Can be called manually to add the time of a callback to the stats. |

## Constructors and Destructors

## [◆](#a5451d487c21b9b97b518589d937e6775)AudioProcessLoadMeasurer()

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| juce::AudioProcessLoadMeasurer::AudioProcessLoadMeasurer | ( |  | ) |  |

Referenced by [juce::AudioProcessLoadMeasurer::ScopedTimer::ScopedTimer()](structjuce_1_1AudioProcessLoadMeasurer_1_1ScopedTimer.html#a335e259d16365be85a2c5b94731cfbed), [juce::AudioProcessLoadMeasurer::ScopedTimer::ScopedTimer()](structjuce_1_1AudioProcessLoadMeasurer_1_1ScopedTimer.html#a1c2290aacafe1ba5299766d2a00eb703), and [juce::AudioProcessLoadMeasurer::ScopedTimer::~ScopedTimer()](structjuce_1_1AudioProcessLoadMeasurer_1_1ScopedTimer.html#a5e34d3f6cbef132932cf7af8ba9bc847).

## [◆](#a0e9d2e2be5168a8ce8438dd82b4a2efc)~AudioProcessLoadMeasurer()

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| juce::AudioProcessLoadMeasurer::~AudioProcessLoadMeasurer | ( |  | ) |  |

Destructor.

## Member Functions

## [◆](#ad70d203df4615d5f95ec0f9defae4509)reset() [1/2]

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| void juce::AudioProcessLoadMeasurer::reset | ( |  | ) |  |

Resets the state.

## [◆](#ad9565502ab5af261a272e086e273d74b)reset() [2/2]

|  |  |  |  |
| --- | --- | --- | --- |
| void juce::AudioProcessLoadMeasurer::reset | ( | double | *sampleRate*, |
|  |  | int | *blockSize* ) |

Resets the counter, in preparation for use with the given sample rate and block size.

## [◆](#ae80e41d40046352ee6924560af77c35c)getLoadAsProportion()

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| double juce::AudioProcessLoadMeasurer::getLoadAsProportion | ( |  | ) | const |

Returns the current load as a proportion 0 to 1.0.

## [◆](#a2a9a340b4255a16b443070330b3ec3f3)getLoadAsPercentage()

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| double juce::AudioProcessLoadMeasurer::getLoadAsPercentage | ( |  | ) | const |

Returns the current load as a percentage 0 to 100.0.

## [◆](#a88d9677c944f15469d0ac25be0389df2)getXRunCount()

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| int juce::AudioProcessLoadMeasurer::getXRunCount | ( |  | ) | const |

Returns the number of over- (or under-) runs recorded since the state was reset.

## [◆](#a4b5e7a6a434d59ed9b139ec362ff4b6c)registerBlockRenderTime()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::AudioProcessLoadMeasurer::registerBlockRenderTime | ( | double | *millisecondsTaken* | ) |  |

Can be called manually to add the time of a callback to the stats.

Normally you probably would never call this - it's simpler and more robust to use a [ScopedTimer](structjuce_1_1AudioProcessLoadMeasurer_1_1ScopedTimer.html "This class measures the time between its construction and destruction and adds it to an AudioProcessL...") to measure the time using an RAII pattern.

## [◆](#a60a7b9119ebb1c469f6d5d9fca8a932f)registerRenderTime()

|  |  |  |  |
| --- | --- | --- | --- |
| void juce::AudioProcessLoadMeasurer::registerRenderTime | ( | double | *millisecondsTaken*, |
|  |  | int | *numSamples* ) |

Can be called manually to add the time of a callback to the stats.

Normally you probably would never call this - it's simpler and more robust to use a [ScopedTimer](structjuce_1_1AudioProcessLoadMeasurer_1_1ScopedTimer.html "This class measures the time between its construction and destruction and adds it to an AudioProcessL...") to measure the time using an RAII pattern.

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