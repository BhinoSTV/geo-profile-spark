import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			colors: {
				// Brand palette: Navy #142D46, Beige #EADFC8, Gold #C6A15B
				blue: { 50:'#F8F4EA',100:'#F1EADA',200:'#EADFC8',300:'#BFC2BE',400:'#8396A0',500:'#2C4864',600:'#223C57',700:'#1B3550',800:'#142D46',900:'#0F2336',950:'#0A1826' },
				sky: { 50:'#F8F4EA',100:'#F1EADA',200:'#EADFC8',300:'#BFC2BE',400:'#8396A0',500:'#2C4864',600:'#223C57',700:'#1B3550',800:'#142D46',900:'#0F2336',950:'#0A1826' },
				cyan: { 50:'#F8F4EA',100:'#F1EADA',200:'#EADFC8',300:'#BFC2BE',400:'#8396A0',500:'#2C4864',600:'#223C57',700:'#1B3550',800:'#142D46',900:'#0F2336',950:'#0A1826' },
				teal: { 50:'#F8F4EA',100:'#F1EADA',200:'#EADFC8',300:'#BFC2BE',400:'#8396A0',500:'#2C4864',600:'#223C57',700:'#1B3550',800:'#142D46',900:'#0F2336',950:'#0A1826' },
				indigo: { 50:'#F8F4EA',100:'#F1EADA',200:'#EADFC8',300:'#BFC2BE',400:'#8396A0',500:'#2C4864',600:'#223C57',700:'#1B3550',800:'#142D46',900:'#0F2336',950:'#0A1826' },
				green: { 50:'#FBF6EA',100:'#F5EAD0',200:'#EBD9AE',300:'#DDC283',400:'#CFAE6C',500:'#C6A15B',600:'#A8843F',700:'#8A6B30',800:'#6B5226',900:'#4D3B1C',950:'#2E2310' },
				emerald: { 50:'#FBF6EA',100:'#F5EAD0',200:'#EBD9AE',300:'#DDC283',400:'#CFAE6C',500:'#C6A15B',600:'#A8843F',700:'#8A6B30',800:'#6B5226',900:'#4D3B1C',950:'#2E2310' },
				yellow: { 50:'#FBF6EA',100:'#F5EAD0',200:'#EBD9AE',300:'#DDC283',400:'#CFAE6C',500:'#C6A15B',600:'#A8843F',700:'#8A6B30',800:'#6B5226',900:'#4D3B1C',950:'#2E2310' },
				amber: { 50:'#FBF6EA',100:'#F5EAD0',200:'#EBD9AE',300:'#DDC283',400:'#CFAE6C',500:'#C6A15B',600:'#A8843F',700:'#8A6B30',800:'#6B5226',900:'#4D3B1C',950:'#2E2310' },
				orange: { 50:'#FBF6EA',100:'#F5EAD0',200:'#EBD9AE',300:'#DDC283',400:'#CFAE6C',500:'#C6A15B',600:'#A8843F',700:'#8A6B30',800:'#6B5226',900:'#4D3B1C',950:'#2E2310' },
				pink: { 50:'#FBF6EA',100:'#F5EAD0',200:'#EBD9AE',300:'#DDC283',400:'#CFAE6C',500:'#C6A15B',600:'#A8843F',700:'#8A6B30',800:'#6B5226',900:'#4D3B1C',950:'#2E2310' },
				purple: { 50:'#F7F3EC',100:'#EDE6D8',200:'#DCD0BB',300:'#C4B499',400:'#A8967A',500:'#8D7B60',600:'#74644D',700:'#5C4F3E',800:'#453B2F',900:'#2E2720',950:'#1C1814' },
				gray: { 50:'#FAF8F3',100:'#F3EFE6',200:'#E5DECF',300:'#CFC7B5',400:'#A29B8B',500:'#7A7568',600:'#5B6B7D',700:'#3F4E60',800:'#27384B',900:'#142D46',950:'#0A1826' },
				slate: { 50:'#FAF8F3',100:'#F3EFE6',200:'#E5DECF',300:'#CFC7B5',400:'#A29B8B',500:'#7A7568',600:'#5B6B7D',700:'#3F4E60',800:'#27384B',900:'#142D46',950:'#0A1826' },
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar-background))',
					foreground: 'hsl(var(--sidebar-foreground))',
					primary: 'hsl(var(--sidebar-primary))',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
					accent: 'hsl(var(--sidebar-accent))',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
					border: 'hsl(var(--sidebar-border))',
					ring: 'hsl(var(--sidebar-ring))'
				}
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: {
						height: '0'
					},
					to: {
						height: 'var(--radix-accordion-content-height)'
					}
				},
				'accordion-up': {
					from: {
						height: 'var(--radix-accordion-content-height)'
					},
					to: {
						height: '0'
					}
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out'
			}
		}
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;
