let selAmt = 500, selFreq = 'one-time', selPay = 'card', selectedBank = null;

        function setFreq(btn, f) {
            document.querySelectorAll('.freq-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selFreq = f;
        }

        function setAmt(btn, a) {
            document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selAmt = a;
            document.getElementById('customAmount').value = '';
            updBtn();
        }

        function onCustomAmt(inp) {
            document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
            selAmt = parseFloat(inp.value) || 0;
            updBtn();
        }

        function updBtn() {
            document.getElementById('btnAmount').textContent = 'Rs. ' + (selAmt || 0).toLocaleString('en-IN');
        }

        function setPayMethod(m, btn) {
            document.querySelectorAll('.pay-tab').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selPay = m;
            selectedBank = null;
            document.querySelectorAll('.pay-panel').forEach(p => p.classList.remove('active'));
            document.getElementById('panel-' + m).classList.add('active');
        }

        function selBank(btn) {
            const par = btn.closest('.pay-panel');
            par.querySelectorAll('.bank-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedBank = btn.textContent;
            const ob = document.getElementById('otherBank');
            if (ob) ob.style.display = selectedBank === 'Other' ? 'block' : 'none';
        }

        function fmtCard(inp) {
            let v = inp.value.replace(/\D/g, '').substring(0, 16);
            inp.value = v.replace(/(.{4})/g, '$1 ').trim();
        }

        function fmtExpiry(inp) {
            let v = inp.value.replace(/\D/g, '').substring(0, 4);
            if (v.length >= 2) v = v.substring(0, 2) + ' / ' + v.substring(2);
            inp.value = v;
        }

        function showErr(id, msg) {
            const el = document.getElementById(id);
            const er = document.getElementById(id + '-err');
            if (el) el.classList.add('err');
            if (er) { if (msg) er.textContent = msg; er.classList.add('show'); }
        }

        function clrErr(id) {
            const el = document.getElementById(id);
            const er = document.getElementById(id + '-err');
            if (el) el.classList.remove('err');
            if (er) er.classList.remove('show');
        }

        function validateForm() {
            let ok = true;
            ['firstName', 'lastName', 'email', 'phone', 'pan', 'cardNumber', 'cardName', 'expiry', 'cvv', 'upiId', 'walletPhone'].forEach(clrErr);
            document.getElementById('terms-err').classList.remove('show');
            ['bank-err', 'wallet-err'].forEach(id => {
                const e = document.getElementById(id);
                if (e) e.classList.remove('show');
            });

            if (!selAmt || selAmt < 1) { alert('Please select or enter a valid donation amount.'); return false; }
            if (!document.getElementById('firstName').value.trim()) { showErr('firstName'); ok = false; }
            if (!document.getElementById('lastName').value.trim()) { showErr('lastName'); ok = false; }

            const em = document.getElementById('email').value.trim();
            if (!em || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) { showErr('email'); ok = false; }

            const ph = document.getElementById('phone').value.replace(/\D/g, '');
            if (!ph || ph.length < 10) { showErr('phone'); ok = false; }

            const pn = document.getElementById('pan').value.trim().toUpperCase();
            if (pn && !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(pn)) { showErr('pan', 'Invalid PAN format. Expected: ABCDE1234F'); ok = false; }

            if (selPay === 'card') {
                const cn = document.getElementById('cardNumber').value.replace(/\s/g, '');
                if (!cn || cn.length !== 16) { showErr('cardNumber'); ok = false; }
                if (!document.getElementById('cardName').value.trim()) { showErr('cardName'); ok = false; }
                const ex = document.getElementById('expiry').value.replace(/\s/g, '');
                if (!ex || !/^\d{2}\/\d{2}$/.test(ex)) { showErr('expiry'); ok = false; }
                else {
                    const [mm, yy] = ex.split('/').map(Number);
                    const now = new Date(), cy = now.getFullYear() % 100, cm = now.getMonth() + 1;
                    if (mm < 1 || mm > 12 || yy < cy || (yy === cy && mm < cm)) { showErr('expiry', 'Card has expired.'); ok = false; }
                }
                const cvvVal = document.getElementById('cvv').value;
                if (!cvvVal || cvvVal.length < 3) { showErr('cvv'); ok = false; }
            }

            if (selPay === 'upi') {
                const u = document.getElementById('upiId').value.trim();
                if (!u || !u.includes('@')) { showErr('upiId', 'Enter a valid UPI ID (e.g. name@upi)'); ok = false; }
            }

            if (selPay === 'netbanking' && !selectedBank) {
                const be = document.getElementById('bank-err');
                be.textContent = 'Please select a bank.';
                be.classList.add('show');
                ok = false;
            }

            if (selPay === 'wallet') {
                if (!selectedBank) {
                    const we = document.getElementById('wallet-err');
                    we.textContent = 'Please select a wallet.';
                    we.classList.add('show');
                    ok = false;
                }
                const wp = document.getElementById('walletPhone').value.replace(/\D/g, '');
                if (!wp || wp.length < 10) { showErr('walletPhone'); ok = false; }
            }
            if (!document.getElementById('chkTerms').checked) {
                document.getElementById('terms-err').classList.add('show');
                ok = false;
            }
            return ok;
        }

        function handleDonate() {
            if (!validateForm()) return;
            const btn = document.getElementById('submitBtn');
            const txt = document.getElementById('btnText');
            const sp = document.getElementById('btnSpinner');
            btn.disabled = true;
            txt.textContent = 'Processing...';
            sp.style.display = 'block';

            setTimeout(() => {
                sp.style.display = 'none';
                btn.disabled = false;
                txt.innerHTML = 'Donate <span id="btnAmount">Rs. ' + selAmt.toLocaleString('en-IN') + '</span> now';
                const txn = 'TXN#PFH-' + Math.floor(Math.random() * 90000000 + 10000000);
                document.getElementById('successAmount').textContent = 'Rs. ' + selAmt.toLocaleString('en-IN');
                document.getElementById('txnId').textContent = txn;
                document.getElementById('successOverlay').classList.add('show');
            }, 2500);
        }

        function closeSuccess() {
            document.getElementById('successOverlay').classList.remove('show');
            document.querySelectorAll('input[type="text"],input[type="email"],input[type="tel"],input[type="password"],input[type="number"]')
                .forEach(e => e.value = '');
            document.getElementById('chkTerms').checked = false;
            document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.preset-btn')[1].classList.add('active');
            selAmt = 500;
            updBtn();
        }

        document.getElementById('phone').addEventListener('input', function () {
            this.value = this.value.replace(/\D/g, '').substring(0, 10);
        });
        updBtn();