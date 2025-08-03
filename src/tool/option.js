export function parseCardInfo(input) {
  const result = {
    fuk_dan: '',
    user_bank_name: '',
    user_bank_number: '',
    user_name: '',
    card_type: '',
    card_country: '',
    card_code: '',
    card_balance: '',
    card_rate: ''
  };

  const billMatch = input.match(/🧾Bill:\s*(\d+)/);
  if (billMatch) result.fuk_dan = billMatch[1];

  const bankNameMatch = input.match(/🏦Bank Name:([^\s]+)/);
  if (bankNameMatch) result.user_bank_name = bankNameMatch[1];

  const bankNumberMatch = input.match(/🏧Bank Number:(\d+)/);
  if (bankNumberMatch) result.user_bank_number = bankNumberMatch[1];

  const payeeNameMatch = input.match(/Payee's Name:\s*([^\d📋]+)/);
  if (payeeNameMatch) result.user_name = payeeNameMatch[1].trim();

  const noteMatch = input.match(/📋Note：([^\n]+)/);
  if (noteMatch) {
    const parts = noteMatch[1].trim().split(/\s+/);
    if (parts.length >= 5) {
      result.card_type = parts[0];
      result.card_country = parts[1];
      result.card_code = parts[2];
      result.card_balance = parts[3];
      result.card_rate = parts[4];
    }
  }

  return result;
}

export function getShift() {
  const now = new Date();
  const hour = now.getHours();

  if (hour >= 9 && hour < 21) {
    return '白班';
  } else {
    return '夜班';
  }
}

export default {parseCardInfo, getShift}