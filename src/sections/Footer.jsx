import './Footer.css'

export const Footer = () => {

    const year = new Date().getFullYear();

    return (
        <footer className="footer">
            <span>Built and designed by Oleg Glotov and Alexander Mukhin.</span>
            <span>© {year} All rights reserved.</span>
        </footer>
    )
}
