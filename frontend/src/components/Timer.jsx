import { useEffect, useState } from "react"


export function Timer() {
    const TIMER_AMOUNT = 1.1 * 60 * 1000

    const [timeLeft, setTimeLeft] = useState(TIMER_AMOUNT)
    const [runningTimer, setRunningTimer] = useState(false)
    const [endTimestamp, setEndTimestamp] = useState(Date.now() + TIMER_AMOUNT)

    useEffect(() => {
        let rafId
        function step() {
            const remainingTime = endTimestamp - Date.now()

            if (remainingTime > 0) {
                setTimeLeft(remainingTime)
                rafId = requestAnimationFrame(step)
            } else {
                setTimeLeft(0)
            }
        }
        if (runningTimer) {
            rafId = requestAnimationFrame(step)
        }

        return () => {
            cancelAnimationFrame(rafId)
        }
    }, [runningTimer])

    function onStart() {
        setEndTimestamp(Date.now() + timeLeft)
        setRunningTimer(true)
    }

    function onPause() {
        setRunningTimer(false)
    }

    function onReset() {
        setRunningTimer(false)
        setTimeLeft(TIMER_AMOUNT)
    }

    function displayTime(ms) {
        const totalSeconds = Math.floor(ms / 1000)
        const remainingMs = Math.floor((ms - totalSeconds * 1000) / 10)
        const minutes = Math.floor(totalSeconds / 60)
        const remainingSeconds = totalSeconds % 60
        return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}.${String(remainingMs).padStart(2, "0")}`
    }

    return (
        <>
            <h1 className="text-white text-center text-6xl mt-5">TIMER</h1>
            <div className="relative flex justify-center items-center mt-10 text-sm font-mono">
                {/* Capa de fondo con efecto ping */}
                {timeLeft <= 60 * 1000 && timeLeft > 0 && (
                    <span className="absolute text-red-500 animate-ping opacity-70 pointer-events-none">
                        {displayTime(timeLeft)}
                    </span>
                )}

                {/* Número principal estable y legible */}
                <span className={timeLeft <= 60 * 1000 ? "text-red-500" : "text-white"}>
                    {displayTime(timeLeft)}
                </span>
            </div>

            {!runningTimer && timeLeft > 0 && <button
                onClick={onStart}
                className="bg-blue-900 text-white rounded-xl px-3 py-2 block mx-auto mt-5"
            >Start</button>}
            {runningTimer && timeLeft > 0 && <button
                onClick={onPause}
                className="bg-blue-900 text-white rounded-xl px-3 py-2 block mx-auto mt-5"
            >Pause</button>}
            {(runningTimer || timeLeft < TIMER_AMOUNT) && <button
                onClick={onReset}
                className="bg-blue-900 text-white rounded-xl px-3 py-2 block mx-auto mt-5"
            >Reset</button>}
        </>
    )
}