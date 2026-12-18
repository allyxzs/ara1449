.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1449 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1449 demo
grafico:
	./bin/ara1449 grafico > assets/grafico.svg
serve:
	./bin/ara1449 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1449 grafico > /tmp/ara1449-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1449-grafico-check.svg
	./bin/ara1449 demo > /dev/null
	./bin/ara1449 explore exemplo/altitude.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
