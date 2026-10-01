.PHONY: help install run build start lint

help:
	@printf '%s\n' \
		'make install  Install dependencies (npm install)' \
		'make run      Start the dev server on http://localhost:3000' \
		'make build    Create a production build' \
		'make start    Serve the production build' \
		'make lint     Run eslint'

install:
	npm install

run:
	npm run dev

build:
	npm run build

start:
	npm run start

lint:
	npm run lint
