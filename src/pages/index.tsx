import Head from 'next/head';
import { Box } from '@chakra-ui/react';

export default function Home() {
    return (
        <>
            <Head>
                <title> tyamabe </title>
                <meta
                    name="description"
                    content="tyamabe home page"
                />
                <meta
                    name="viewport"
                    content="width=device-width, initial-scale=1"
                />


            </Head>

            <Box
                fontFamily="'Noto Sans JP', 'Hiragino Sans', 'Yu Gothic', sans-serif"
                marginY={100}
            >
                {/* TOP */}
                <Box
                    textAlign="center"
                    fontSize={50}
                    id="home"
                >
                    tyamabe
                </Box>
            
            </Box>
        </>
    );
}
