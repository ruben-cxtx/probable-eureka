import {Button, Html, Head, Body, Row, Column, Section, Tailwind, Img, Text, Hr, Container} from "@react-email/components";
import * as React from "react";

export default function Email() {
    return (
        <Html>
            <Head />
            <Tailwind>
            <Body className="p-0 m-0">
                <Container className="max-w-full mx-auto">
                    <Section style={{ backgroundColor: 'rgb(0, 50, 160)' }} className="p-6">
                        <Row>
                            <Column align="left" style={{ width: '50%' }}>
                                <Img 
                                    src="https://www.copaair.com/webassets/images/copa-logo-white.png" 
                                    alt="Copa Airlines" 
                                    width="200" 
                                    height="auto" 
                                />
                            </Column>
                            <Column align="right" style={{ width: '50%' }}>
                                <Text className="text-white text-sm m-0 mb-1" style={{ margin: '0 0 4px 0', fontSize: '14px' }}>
                                    Código de Reservación
                                </Text>
                                <Text className="text-white text-base font-bold m-0">
                                    EBXGHT
                                </Text>
                            </Column>
                        </Row>
                        <Hr className="w-[98%] mx-auto my-6 h-[1px] bg-[#667eb5]"/>
                        <Section>
                            <Row>
                                <Column>
                                    <Text className="px-6 text-4xl font-bold text-white font-arial">
                                        Es Hora de realizar check in
                                    </Text>
                                    <Text className="px-6 text-base text-white font-arial">
                                    Selecciona asientos, ahorra dinero pagando por adelantado tus maletas en línea y descarga tu pase de abordar. 
                                    </Text>
                                </Column>1
                            </Row>
                        </Section>
                    </Section>
                    
                </Container>
            </Body>
            </Tailwind>
        </Html>
    )
}