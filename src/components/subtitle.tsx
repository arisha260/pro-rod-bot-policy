type Props = {
    text: string;
}

export function Subtitle ({text}:Props) {
    return (
        <p className='s-title'>{text}</p>
    )
}