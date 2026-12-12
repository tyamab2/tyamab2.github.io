import { SimpleGrid } from '@chakra-ui/react';
import { NavbarItem } from '../molecules/NavbarItem';

const Navbar = () => {
    return (
        <>
            <SimpleGrid
                px={30}
                py={3}
                bg="black"
                color="white"
                fontSize={20}
                position="fixed"
                width="full"
                columns={1}
                zIndex={10}
            >
                <NavbarItem
                    label="home"
                    href="/"
                />{' '}
            </SimpleGrid>
        </>
    );
};

export default Navbar;
