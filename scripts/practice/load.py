"""load(module) -> QS of an existing chapter script without building it."""
import importlib, bank
def load(name):
    real = bank.build
    bank.build = lambda *a, **k: None
    try:
        return importlib.import_module(name).QS
    finally:
        bank.build = real
