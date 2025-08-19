type Props = {
    text: string;
}

export function LiText ({text}:Props) {
    return (
        <p className='d-text li-text'>{text}</p>
    )
}