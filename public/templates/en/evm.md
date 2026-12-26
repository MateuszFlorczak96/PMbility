# EVM worksheet — inputs and checks

Example: BAC=100000, PV=50000, completion=55%, AC=45000. PV comes from the baseline, not elapsed time unless the baseline is linear.

| Metric | Formula | Example |
|---|---|---|
| EV | BAC × completion | 55000 |
| CPI | EV / AC | 1.2222 |
| SPI | EV / PV | 1.10 |
| EAC | BAC / CPI | 81818.18 |
| TCPI | (BAC − EV) / (BAC − AC) | 0.8182 |

An invalid denominator means an undefined result. Calculator: https://pmbility.com/en/evm/

PMbility · Mateusz Florczak
