import {RangeControl} from '@wordpress/components';

export function testComponent() {
	return <>
		<RangeControl value={1} onChange={() => {}} size="compact" />
		<RangeControl value={1} onChange={() => {}} size="default" />
	</>;
}
