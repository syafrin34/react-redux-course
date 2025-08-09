import { ContactButton } from "./ContactButton"

export const Footer = ()=>{
    return (
        <footer className="min-h-16 py-8 border-t flex items-center justify-between px-20 mt-20">
            <p >Corporatex Copyright 2024</p>
            <ContactButton>
                Halo Dunia
            </ContactButton>
        </footer>
    )
}