import DirectionalButton from "./DirectionalButton"

function Button ({
    cta,
    link,
    secondary = false,
    className = "",
}) {
    return(
        <DirectionalButton
            href={link}
            variant={secondary ? "outline" : "filled"}
            className={`py-4 px-8 rounded-full font-semibold border ${
                secondary ? "border-white" : "border-none bg-white"
            } ${className}`}
        >
            {cta}
        </DirectionalButton>
    )
}

export default Button;