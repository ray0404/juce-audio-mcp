- [Modules](index.html)
- [All Classes](classes.html)
- [Tutorials](https://juce.com/learn/tutorials)
- [Course](https://juce.com/learn/course)



Loading...

Searching...

No Matches

- [juce](namespacejuce.html)
- [AudioWorkgroup](classjuce_1_1AudioWorkgroup.html)

[Public Types](#pub-types) |
[Public Member Functions](#pub-methods) |
[List of all members](classjuce_1_1AudioWorkgroup-members.html)

juce::AudioWorkgroup Class Reference

## Detailed Description

A handle to an audio workgroup, which is a collection of realtime threads working together to produce audio by a common deadline.

You can use this class to join a real-time worker thread to a workgroup. Rather than constructing instances of this class directly, you should use functions like [AudioProcessor::audioWorkgroupContextChanged()](classjuce_1_1AudioProcessor.html#ad6fed67a06c66efe842ee5f053298c87 "This is called by the host when the thread workgroup context has changed.") and [AudioIODevice::getWorkgroup()](classjuce_1_1AudioIODevice.html#a5c0fba35cdd0ad6558e50e2f44542086 "Returns the workgroup for this device.") to fetch an engaged workgroup from the system.

The class contains a single method, [join()](#af1d81c84011886c97f774de3d1f0d8a5 "This method attempts to join the calling thread to this workgroup."). Call this from your real-time thread to with register this workgroup.

Here's an example of how you might use this class:

Constructor()

{

startRealtimeThread ([Thread::RealtimeOptions](structjuce_1_1Thread_1_1RealtimeOptions.html){}.[withApproximateAudioProcessingTime](structjuce_1_1Thread_1_1RealtimeOptions.html#a509e20e7a68e4f938d561df932714e88) (samplesPerFrame, sampleRate));

or

startRealtimeThread ([Thread::RealtimeOptions](structjuce_1_1Thread_1_1RealtimeOptions.html){}.[withProcessingTimeMs](structjuce_1_1Thread_1_1RealtimeOptions.html#aea03b27be6647d177441ab102562d7ab) (10));

}

void [Thread::run](classjuce_1_1Thread.html#a7ab346d5c4a177c46ac7ef99720444b7)() override

{

WorkgroupToken token;

getWorkgroup().join (token);

while (wait (-1) && ! threadShouldExit())

{

// If the workgroup has changed, rejoin the workgroup with the same token.

if (workgroupChanged())

getWorkgroup().join (token);

// Perform the work here

}

}

void [AudioProcessor::processBlock](classjuce_1_1AudioProcessor.html#a71b1c45ca177c86114f8e744638efedd)()

{

workerThread->notify();

}

[juce::AudioProcessor::processBlock](classjuce_1_1AudioProcessor.html#a71b1c45ca177c86114f8e744638efedd)

virtual void processBlock(AudioBuffer< float > &buffer, MidiBuffer &midiMessages)=0

Renders the next block.

[juce::Thread::run](classjuce_1_1Thread.html#a7ab346d5c4a177c46ac7ef99720444b7)

virtual void run()=0

Must be implemented to perform the thread's actual code.

[juce::Thread::RealtimeOptions](structjuce_1_1Thread_1_1RealtimeOptions.html)

A selection of options available when creating realtime threads.

**Definition** juce\_Thread.h:89

[juce::Thread::RealtimeOptions::withApproximateAudioProcessingTime](structjuce_1_1Thread_1_1RealtimeOptions.html#a509e20e7a68e4f938d561df932714e88)

RealtimeOptions withApproximateAudioProcessingTime(int samplesPerFrame, double sampleRate) const

Specify the maximum amount of processing time required each time the thread wakes up.

**Definition** juce\_Thread.h:136

[juce::Thread::RealtimeOptions::withProcessingTimeMs](structjuce_1_1Thread_1_1RealtimeOptions.html#aea03b27be6647d177441ab102562d7ab)

RealtimeOptions withProcessingTimeMs(double newProcessingTimeMs) const

Specify the expected amount of processing time required each time the thread wakes up.

**Definition** juce\_Thread.h:108

See also
:   [Thread](classjuce_1_1Thread.html "Encapsulates a thread."), [AudioProcessor](classjuce_1_1AudioProcessor.html "Base class for audio processing classes or plugins."), [WorkgroupToken](classjuce_1_1WorkgroupToken.html "Created by AudioWorkgroup to join the calling thread to a workgroup.")

---

The documentation for this class was generated from the following file:

- juce\_audio\_basics/utilities/[juce\_AudioWorkgroup.h](juce__AudioWorkgroup_8h.html)

|  |  |
| --- | --- |
| Public Types | |
| using | [Erased](#affdbcc745a4aab24021a215559b65a02) = FixedSizeFunction<64, const WorkgroupProvider\*()> |

|  |  |
| --- | --- |
| Public Member Functions | |
|  | [AudioWorkgroup](#a1389be8fa552ed3398bab03ba8c1569d) ([Erased](#affdbcc745a4aab24021a215559b65a02) e) |
|  | [AudioWorkgroup](#ab13b2e53ef11065cce08f9de98172b66) (AudioWorkgroup &&)=default |
|  | Move constructor. |
| [AudioWorkgroup](#a1389be8fa552ed3398bab03ba8c1569d) & | [operator=](#a67b8ed33646d7872cef830abb8774cff) ([AudioWorkgroup](#a1389be8fa552ed3398bab03ba8c1569d) &&)=default |
|  | Move assignment operator. |
|  | [AudioWorkgroup](#a8615d9328fee04268a4e01cdcad784fc) (const AudioWorkgroup &) |
|  | Copy constructor. |
| [AudioWorkgroup](#a1389be8fa552ed3398bab03ba8c1569d) & | [operator=](#a3b748f5040be987f7b2a32ada30d9193) (const [AudioWorkgroup](#a1389be8fa552ed3398bab03ba8c1569d) &other) |
|  | Copy assignment operator. |
|  | [AudioWorkgroup](#aca6ad780e40aa9ca7fc75c45845c5075) ()=default |
|  | Constructs a disengaged handle that does not represent any workgroup. |
| void | [join](#af1d81c84011886c97f774de3d1f0d8a5) ([WorkgroupToken](classjuce_1_1WorkgroupToken.html) &token) const |
|  | This method attempts to join the calling thread to this workgroup. |
| bool | [operator==](#ad0d97618b63dd0d2ad59c463c9837d66) (const [AudioWorkgroup](#a1389be8fa552ed3398bab03ba8c1569d) &other) const |
|  | Equality operator. |
| bool | [operator!=](#a01176a86c817c5e14edb72818de33103) (const [AudioWorkgroup](#a1389be8fa552ed3398bab03ba8c1569d) &other) const |
|  | Inequality operator. |
|  | [operator bool](#a40f1b7c834268cb070369ea13b13c1b1) () const |
|  | Returns true if and only if this object represents a workgroup. |
| void | [reset](#a378230e2338cfe2fbbc8977397249c4e) () |
|  | Disengages this instance so that it no longer represents a workgroup. |
| size\_t | [getMaxParallelThreadCount](#ab23deb709854895300cbb4f24c251b34) () const |
|  | Returns the recommended maximum number of parallel threads that should join this workgroup. |

## Member Typedef Documentation

## [◆](#affdbcc745a4aab24021a215559b65a02)Erased

|  |
| --- |
| using [juce::AudioWorkgroup::Erased](#affdbcc745a4aab24021a215559b65a02) = FixedSizeFunction<64, const WorkgroupProvider\*()> |

## Constructors and Destructors

## [◆](#a1389be8fa552ed3398bab03ba8c1569d)AudioWorkgroup() [1/4]

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | juce::AudioWorkgroup::AudioWorkgroup | ( | [Erased](#affdbcc745a4aab24021a215559b65a02) | *e* | ) |  | | inlineexplicit |

Referenced by [AudioWorkgroup()](#ab13b2e53ef11065cce08f9de98172b66), [AudioWorkgroup()](#a8615d9328fee04268a4e01cdcad784fc), [operator!=()](#a01176a86c817c5e14edb72818de33103), [operator=()](#a67b8ed33646d7872cef830abb8774cff), [operator=()](#a3b748f5040be987f7b2a32ada30d9193), and [operator==()](#ad0d97618b63dd0d2ad59c463c9837d66).

## [◆](#ab13b2e53ef11065cce08f9de98172b66)AudioWorkgroup() [2/4]

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | juce::AudioWorkgroup::AudioWorkgroup | ( | AudioWorkgroup && |  | ) |  | | default |

Move constructor.

References [AudioWorkgroup()](#a1389be8fa552ed3398bab03ba8c1569d).

## [◆](#a8615d9328fee04268a4e01cdcad784fc)AudioWorkgroup() [3/4]

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| juce::AudioWorkgroup::AudioWorkgroup | ( | const AudioWorkgroup & |  | ) |  |

Copy constructor.

References [AudioWorkgroup()](#a1389be8fa552ed3398bab03ba8c1569d).

## [◆](#aca6ad780e40aa9ca7fc75c45845c5075)AudioWorkgroup() [4/4]

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | juce::AudioWorkgroup::AudioWorkgroup | ( |  | ) |  | | default |

Constructs a disengaged handle that does not represent any workgroup.

## Member Functions

## [◆](#a67b8ed33646d7872cef830abb8774cff)operator=() [1/2]

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [AudioWorkgroup](#a1389be8fa552ed3398bab03ba8c1569d) & juce::AudioWorkgroup::operator= | ( | [AudioWorkgroup](#a1389be8fa552ed3398bab03ba8c1569d) && |  | ) |  | | default |

Move assignment operator.

References [AudioWorkgroup()](#a1389be8fa552ed3398bab03ba8c1569d).

## [◆](#a3b748f5040be987f7b2a32ada30d9193)operator=() [2/2]

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | [AudioWorkgroup](#a1389be8fa552ed3398bab03ba8c1569d) & juce::AudioWorkgroup::operator= | ( | const [AudioWorkgroup](#a1389be8fa552ed3398bab03ba8c1569d) & | *other* | ) |  | | inline |

Copy assignment operator.

References [AudioWorkgroup()](#a1389be8fa552ed3398bab03ba8c1569d).

## [◆](#af1d81c84011886c97f774de3d1f0d8a5)join()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| void juce::AudioWorkgroup::join | ( | [WorkgroupToken](classjuce_1_1WorkgroupToken.html) & | *token* | ) | const |

This method attempts to join the calling thread to this workgroup.

If the join operation is successful, the token will be engaged, i.e. its getTokenProvider() function will return non-null.

If the token is already engaged and represents a join to another workgroup, the thread will leave that workgroup before joining the workgroup represented by this object. If the 'token' is already engaged and is passed to the same workgroup, the method will not perform any action.

It's important to note that the lifetime of the token should not exceed the lifetime of the associated thread and must be destroyed on the same thread.

## [◆](#ad0d97618b63dd0d2ad59c463c9837d66)operator==()

|  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| bool juce::AudioWorkgroup::operator== | ( | const [AudioWorkgroup](#a1389be8fa552ed3398bab03ba8c1569d) & | *other* | ) | const |

Equality operator.

References [AudioWorkgroup()](#a1389be8fa552ed3398bab03ba8c1569d).

Referenced by [operator!=()](#a01176a86c817c5e14edb72818de33103).

## [◆](#a01176a86c817c5e14edb72818de33103)operator!=()

|  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  |  | | --- | --- | --- | --- | --- | --- | | bool juce::AudioWorkgroup::operator!= | ( | const [AudioWorkgroup](#a1389be8fa552ed3398bab03ba8c1569d) & | *other* | ) | const | | inline |

Inequality operator.

References [AudioWorkgroup()](#a1389be8fa552ed3398bab03ba8c1569d), and [operator==()](#ad0d97618b63dd0d2ad59c463c9837d66).

## [◆](#a40f1b7c834268cb070369ea13b13c1b1)operator bool()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | juce::AudioWorkgroup::operator bool | ( |  | ) | const | | explicit |

Returns true if and only if this object represents a workgroup.

## [◆](#a378230e2338cfe2fbbc8977397249c4e)reset()

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| |  |  |  |  |  | | --- | --- | --- | --- | --- | | void juce::AudioWorkgroup::reset | ( |  | ) |  | | inline |

Disengages this instance so that it no longer represents a workgroup.

After this call, operator bool() will return false.

## [◆](#ab23deb709854895300cbb4f24c251b34)getMaxParallelThreadCount()

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| size\_t juce::AudioWorkgroup::getMaxParallelThreadCount | ( |  | ) | const |

Returns the recommended maximum number of parallel threads that should join this workgroup.

This recommendation is based on the workgroup attributes and current hardware, but not on system load. On a very busy system, it may be more effective to use fewer parallel threads.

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