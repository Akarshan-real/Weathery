import CurrentLocationButton from "./CurrentLocationButton"
import HeadingText from "./HeadingText"
import UnitToggle from "./UnitToggle"

export default () => {
    return (
        <header className="border-b border-[#3c3c3c] bg-black">
            <div className="max-w-360 mx-auto px-6 py-4 flex items-center justify-between">
                <HeadingText />

                <div className="flex items-center space-x-4">
                    <UnitToggle />
                    <CurrentLocationButton />
                </div>
            </div>
        </header>
    )
}